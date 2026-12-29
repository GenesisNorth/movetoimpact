"use client";
import { useState } from "react";
import { costs, naira, whatsappLink } from "@/lib/site";

const MIN = 10_000;
const presets = [MIN, 35000, 100000, 250000, 700000];
const MAX = 100_000_000;

export function Give() {
  const [amount, setAmount] = useState(35000);
  const kits = Math.floor(amount / costs.kit);
  const lit = Math.min(kits, costs.kitTarget);
  const sch = Math.floor(amount / costs.scholarship);
  const pct = Math.round((amount / costs.scholarship) * 100);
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
        <div className="chips" role="group" aria-label="Suggested amounts">
          {presets.map((p) => <button key={p} type="button" aria-pressed={p === amount} onClick={() => setAmount(p)}>{naira(p)}</button>)}
        </div>
        {amount >= MIN
          ? <a className="btn btn-o" href={whatsappLink(msg)} target="_blank" rel="noreferrer">Give {naira(amount)} on WhatsApp</a>
          : <p className="small">{amount > 0 ? `The minimum gift is ${naira(MIN)}.` : `Enter an amount of ${naira(MIN)} or more to continue.`}</p>}
        <p className="small">This opens a message to our team, who will reply with how to pay. No payment is taken on this website.</p>
      </div>
      <div className="give-out">
        <div className="dots" aria-hidden="true">
          {Array.from({ length: costs.kitTarget }, (_, i) => <i key={i} data-on={i < lit} style={{ transitionDelay: `${(i % 20) * 12}ms` }} />)}
        </div>
        <p className="give-say" aria-live="polite">
          {kits === 0
            ? <>{naira(costs.kit)} covers learning materials for one student.</>
            : <><strong>{kits.toLocaleString("en-NG")} {kits === 1 ? "student" : "students"}</strong> with books, notebooks and writing pads, or <strong>{sch >= 1 ? `${sch.toLocaleString("en-NG")} full ${sch === 1 ? "scholarship" : "scholarships"}` : `${Math.max(pct, 1)}% of a scholarship`}</strong>.</>}
        </p>
        <p className="small">Each dot is one of the 200 students in our ninth edition plan. Costs come from that budget: {naira(costs.kit)} for a student’s materials and {naira(costs.scholarship)} for a scholarship.</p>
      </div>
    </div>
  );
}
