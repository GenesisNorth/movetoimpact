"use client";
import { useState } from "react";
import { costs, naira, whatsappLink } from "@/lib/site";
import { CurrencyPicker, Money, useLocal } from "./Currency";

const MIN = costs.kit;
const presets = [10_000, 20_000, 50_000, 100_000, 500_000, 1_000_000];
const MAX = 100_000_000;

export function Give() {
  const [amount, setAmount] = useState(2 * MIN);
  const kits = Math.floor(amount / costs.kit);
  const lit = Math.min(kits, costs.kitTarget);
  const sch = Math.floor(amount / costs.scholarship);
  const pct = Math.round((amount / costs.scholarship) * 100);
  const { local } = useLocal();
  const fx = amount > 0 ? local(amount) : null;
  const msg = `Hello Move to Impact, I would like to give ${naira(amount)}. Please tell me how.`;

  return (
    <div className="give">
      <div className="give-form">
        <label htmlFor="amount">Your gift in naira</label>
        <div className="give-input">
          <span aria-hidden="true">₦</span>
          <input id="amount" inputMode="numeric" autoComplete="off" value={amount ? amount.toLocaleString("en-NG") : ""} placeholder="0"
            onChange={(e) => setAmount(Math.min(MAX, Number(e.target.value.replace(/\D/g, "")) || 0))} />
        </div>
        {fx && <p className="give-fx" aria-live="polite">About {fx}</p>}
        <div className="chips" role="group" aria-label="Suggested amounts">
          {presets.map((p) => <button key={p} type="button" aria-pressed={p === amount} onClick={() => setAmount(p)}>{naira(p)}</button>)}
        </div>
        {amount >= MIN
          ? <a className="btn btn-o" href={whatsappLink(msg)} target="_blank" rel="noreferrer">Give {naira(amount)} on WhatsApp</a>
          : <p className="small">{amount > 0 ? `The minimum gift is ${naira(MIN)}.` : `Enter an amount of ${naira(MIN)} or more to continue.`}</p>}
        <p className="small">This opens a message to our team, who will reply with how to pay. No payment is taken on this website.</p>
        <CurrencyPicker />
      </div>
      <div className="give-out">
        <div className="dots" aria-hidden="true">
          {Array.from({ length: costs.kitTarget }, (_, i) => <i key={i} data-on={i < lit} style={{ transitionDelay: `${(i % 20) * 12}ms` }} />)}
        </div>
        <p className="give-say" aria-live="polite">
          {kits === 0
            ? <><Money n={costs.kit} /> supports one child.</>
            : <><strong>{kits.toLocaleString("en-NG")} {kits === 1 ? "child" : "children"}</strong> supported with sandals, or <strong>{sch >= 1 ? `${sch.toLocaleString("en-NG")} full ${sch === 1 ? "scholarship" : "scholarships"}` : `${Math.max(pct, 1)}% of a scholarship`}</strong>.</>}
        </p>
        <p className="small">Each dot is one child. Every <Money n={costs.kit} /> supports one child, so {naira(2 * costs.kit)} supports two, and so on. A full scholarship costs {naira(costs.scholarship)}.</p>
      </div>
    </div>
  );
}
