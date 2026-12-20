"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const ways = ["Volunteer my time", "Partner or sponsor", "Put a school forward", "Speak or teach", "Something else"];

export function Contact() {
  const [way, setWay] = useState(ways[0]);
  return (
    <form className="contact" onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const text = `Hello Move to Impact, my name is ${String(d.get("name")).trim()}.\nI would like to: ${way}.\n\n${String(d.get("message")).trim()}`.trim();
      window.open(whatsappLink(text), "_blank", "noopener");
    }}>
      <fieldset>
        <legend>I would like to</legend>
        <div className="chips">
          {ways.map((w) => (
            <label key={w} className="chip"><input type="radio" name="way" value={w} checked={way === w} onChange={() => setWay(w)} /><span>{w}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="message">Tell us a little more</label><textarea id="message" name="message" rows={4} required /></div>
      <button className="btn btn-o" type="submit">Send on WhatsApp</button>
    </form>
  );
}
