"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { naira } from "@/lib/site";

/**
 * Show naira amounts in the visitor's own currency as well.
 * The currency is guessed from the device's time zone, then its language settings,
 * and the visitor can change it. Rates come from open.er-api.com and are cached for a day.
 * If rates can't be loaded, the site simply shows naira alone.
 */

export const currencies = ["NGN", "USD", "GBP", "EUR", "CAD", "AUD", "GHS", "KES", "ZAR", "AED"] as const;
export type Code = (typeof currencies)[number];

const euro = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
const byCountry: Record<string, Code> = {
  NG: "NGN", US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", GH: "GHS", KE: "KES", ZA: "ZAR", AE: "AED",
  ...Object.fromEntries(euro.map((c) => [c, "EUR" as Code])),
};
/** Time zones of the places our visitors most often come from. */
const byZone: Record<string, Code> = {
  "Africa/Lagos": "NGN", "Europe/London": "GBP", "Europe/Dublin": "EUR", "Africa/Accra": "GHS", "Africa/Nairobi": "KES",
  "Africa/Johannesburg": "ZAR", "Asia/Dubai": "AED", "America/Toronto": "CAD", "America/Vancouver": "CAD", "America/Edmonton": "CAD",
  "America/Winnipeg": "CAD", "America/Halifax": "CAD",
};

function guess(): Code {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (byZone[zone]) return byZone[zone];
    if (zone.startsWith("Australia/")) return "AUD";
    if (zone.startsWith("America/")) return "USD";
    if (zone.startsWith("Europe/")) return "EUR";
    for (const l of navigator.languages ?? [navigator.language]) {
      const region = l.split("-")[1]?.toUpperCase();
      if (region && byCountry[region]) return byCountry[region];
    }
  } catch {}
  return "NGN";
}

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

type Ctx = { code: Code; rates: Record<string, number> | null; setCode: (c: Code) => void };
const CurrencyContext = createContext<Ctx>({ code: "NGN", rates: null, setCode: () => {} });

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [code, setCodeState] = useState<Code>("NGN");
  const [rates, setRates] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    const saved = read("mti-currency") as Code | null;
    setCodeState(saved && currencies.includes(saved) ? saved : guess());
    const cached = read("mti-rates");
    if (cached) {
      try {
        const c = JSON.parse(cached);
        if (Date.now() - c.at < 864e5) { setRates(c.rates); return; }
      } catch {}
    }
    fetch("https://open.er-api.com/v6/latest/NGN")
      .then((r) => r.json())
      .then((d) => {
        if (d.result !== "success") return;
        setRates(d.rates);
        write("mti-rates", JSON.stringify({ at: Date.now(), rates: d.rates }));
      })
      .catch(() => {});
  }, []);

  const setCode = (c: Code) => { setCodeState(c); write("mti-currency", c); };
  return <CurrencyContext.Provider value={{ code, rates, setCode }}>{children}</CurrencyContext.Provider>;
}

/** The visitor's currency, and a formatter for a naira amount in it (null when it is naira or rates are missing). */
export function useLocal() {
  const { code, rates, setCode } = useContext(CurrencyContext);
  const local = (n: number) => {
    if (code === "NGN" || !rates?.[code]) return null;
    const v = n * rates[code];
    return new Intl.NumberFormat(undefined, { style: "currency", currency: code, maximumFractionDigits: v < 10 ? 2 : 0, minimumFractionDigits: v < 10 ? 2 : 0 }).format(v);
  };
  return { code, setCode, local, ready: !!rates };
}

/** A naira amount, followed by its value in the visitor's currency when that differs. */
export function Money({ n }: { n: number }) {
  const { local } = useLocal();
  const l = local(n);
  return <>{naira(n)}{l && <span className="fx"> ≈ {l}</span>}</>;
}

const names: Record<Code, string> = {
  NGN: "Naira only", USD: "US dollars", GBP: "British pounds", EUR: "Euros", CAD: "Canadian dollars",
  AUD: "Australian dollars", GHS: "Ghanaian cedis", KES: "Kenyan shillings", ZAR: "South African rand", AED: "UAE dirhams",
};

/** Lets the visitor choose which currency to see amounts in. */
export function CurrencyPicker() {
  const { code, setCode, ready } = useLocal();
  return (
    <div className="fx-pick">
      <label htmlFor="fx">Also show amounts in</label>
      <select id="fx" value={code} onChange={(e) => setCode(e.target.value as Code)}>
        {currencies.map((c) => <option key={c} value={c}>{c === "NGN" ? names[c] : `${c}, ${names[c]}`}</option>)}
      </select>
      {code !== "NGN" && (ready
        ? <p className="small">Approximate, at today’s exchange rate. Gifts are paid in naira. <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates by Exchange Rate API</a></p>
        : <p className="small">Loading today’s exchange rate…</p>)}
    </div>
  );
}
