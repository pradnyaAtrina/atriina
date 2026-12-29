"use client";
import { useState } from "react";
import s from "./home.module.css";

const people = [
  { who: "Advisor", ask: "What did we promise the Rivera family?", chores: ["Search the CRM notes", "Look for the goals letter", "Call J. Chen, who is on leave"],
    answer: "We promised to rebalance their plan by April 15, before the college payment.",
    records: [["Rivera plan", "CRM", "3 versions"], ["March review", "Meeting", "No notes shared"], ["Goals letter", "Document", "No access"]] },
  { who: "Sales rep", ask: "Why has the Dallas store stopped ordering?", chores: ["Check the order system", "Scroll through old emails", "Ask finance, then wait"],
    answer: "A damaged delivery on May 3. Their credit is still open, so settle that first.",
    records: [["Order history", "ERP", "Shows when, not why"], ["Credit request", "Ticket", "Waiting on finance"], ["Manager’s note", "Email", "In one inbox"]] },
  { who: "Engineer", ask: "Line 4 is overheating. What worked last time?", chores: ["Search three folders", "Ask the night shift", "Find the one person who knows"],
    answer: "The cooling filter was blocked. Replace it and follow repair guide 12.",
    records: [["Repair guide 12", "Document", "In three folders"], ["Filter replaced", "Ticket", "Closed, no detail"], ["Night shift notes", "Chat", "Buried in chat"]] },
];

export default function Ask() {
  const [i, setI] = useState(0);
  const [linked, setLinked] = useState(true);
  const p = people[i];
  return (
    <div data-still>
      <div className={s.bar}>
        <div className={s.tabs} role="group" aria-label="Who is asking">
          {people.map((x, n) => <button key={x.who} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.who}</button>)}
        </div>
        <button type="button" role="switch" aria-checked={linked} className={s.switch} onClick={() => setLinked(!linked)}>
          <span>Shared context</span><i />
        </button>
      </div>
      <div className={s.ask} data-stage data-linked={linked}>
        <p className={s.question}>{p.ask}</p>
        <ul className={s.records}>
          {p.records.map(([name, from, problem]) => <li key={name}><b>{name}</b><span>{linked ? from : problem}</span></li>)}
        </ul>
        <svg className={s.wires} viewBox="0 0 120 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50C70 50 50 150 120 150M0 150H120M0 250C70 250 50 150 120 150" />
        </svg>
        <div className={s.answer} aria-live="polite">
          {linked
            ? <div key={i}><p>One answer, with its sources</p><p className={s.big}>{p.answer}</p></div>
            : <div key={-1 - i}><p>Today, they have to</p><ol>{p.chores.map((c) => <li key={c}>{c}</li>)}</ol><p>Then they guess, or ask you.</p></div>}
        </div>
      </div>
    </div>
  );
}
