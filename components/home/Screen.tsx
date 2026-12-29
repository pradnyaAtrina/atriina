"use client";
import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

const requests = [
  { tab: "Late payments", ask: "Which clients are late on payment? Draft a reminder for each.", work: [["Reading open invoices", "Found 3 late invoices"], ["Reading past emails", "Found their promises"], ["Writing 3 reminders", "3 reminders written"], ["Matching the amounts", "Every amount matches"]],
    ready: "3 reminders are ready", note: "Nothing is sent until you approve.", button: "Approve and send", done: "Approved and sent", saved: "Saved to the ERP and CRM." },
  { tab: "Low stock", ask: "Which stores will run out this week, and what should we move?", work: [["Reading store sales", "2 stores out by Friday"], ["Reading the stock", "Austin has spare stock"], ["Planning the transfer", "Transfer plan written"], ["Testing cost and time", "On time and in budget"]],
    ready: "The transfer plan is ready", note: "No stock moves until you approve.", button: "Approve transfer", done: "Approved, transfer booked", saved: "Saved to the ERP." },
  { tab: "New hire", ask: "Plan the first week for Maria, who joins on Monday.", work: [["Reading role and team", "Found role and manager"], ["Reading joining rules", "4 things to set up"], ["Writing the first week", "First week written"], ["Checking access rules", "Access matches the role"]],
    ready: "The joining plan is ready", note: "No invites go out until you approve.", button: "Approve plan", done: "Approved, invites sent", saved: "Saved to the ERP." },
];
const agents = ["Research", "Context", "Draft", "Check"];

export default function Screen() {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(4); // agents finished
  const [approved, setApproved] = useState(false);
  const r = requests[i];
  const root = useRef<HTMLDivElement>(null);

  // Runs the first example once, when the screen comes into view.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setStep(0); } }, { threshold: 0.5 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (step >= 4) return;
    const t = setTimeout(() => setStep(step + 1), 900);
    return () => clearTimeout(t);
  }, [step]);

  const pick = (n: number) => {
    setI(n);
    setApproved(false);
    setStep(matchMedia("(prefers-reduced-motion: reduce)").matches ? 4 : 0);
  };

  return (
    <div ref={root} className={s.screen} data-stage data-busy={step < 4} data-still role="group" aria-label="Example screen with sample data">
      <div className={s.tabs} role="group" aria-label="Example requests">
        {requests.map((x, n) => <button key={x.tab} type="button" aria-pressed={n === i} onClick={() => pick(n)}>{x.tab}</button>)}
      </div>
      <p className={s.bubble} key={i}>{r.ask}</p>
      <ul className={s.agents}>
        {agents.map((name, n) => {
          const state = n < step ? "done" : n === step ? "working" : "waiting";
          return <li key={name} data-state={state}><i /><b>{name}</b><span>{state === "waiting" ? "Waiting" : r.work[n][state === "done" ? 1 : 0]}</span></li>;
        })}
      </ul>
      <div className={s.approve} aria-live="polite">
        {step < 4 ? <p><b>Working on it</b><span>Nothing needs you yet.</span></p>
          : approved ? <p><b>{r.done}</b><span>{r.saved}</span></p>
          : <><p><b>{r.ready}</b><span>{r.note}</span></p><button type="button" onClick={() => setApproved(true)}>{r.button}</button></>}
      </div>
    </div>
  );
}
