"use client";
import { useState } from "react";
import s from "./home.module.css";

const jobs = [
  { tab: "Finance", goal: "Late invoice", bad: "5 invoices owed", good: "3 invoices owed", test: "Payments", who: "Finance head", out: "Reminder", to: "To the client", lesson: "Check payments first" },
  { tab: "Human resources", goal: "New hire", bad: "Laptop on day three", good: "Laptop on day one", test: "Joining policy", who: "HR head", out: "Joining plan", to: "To the manager", lesson: "Order laptops early" },
  { tab: "Engineering", goal: "Prompt", bad: "Saves card data", good: "Saves no card data", test: "Security rules", who: "Tech lead", out: "New feature", to: "To production", lesson: "Keep card data out" },
];

export default function Factory() {
  const [i, setI] = useState(0);
  const j = jobs[i];
  return (
    <div data-still>
      <div className={s.tabs} role="group" aria-label="Kind of job">
        {jobs.map((x, n) => <button key={x.tab} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.tab}</button>)}
      </div>
      <div className={s.lineWrap}>
      <div className={s.track} data-stage aria-hidden="true" />
      <ol className={s.line} key={i}>
        <li><h3>Goal</h3><p>{j.goal}</p></li>
        <li><h3>AI agents work</h3><p>Research, draft, check</p></li>
        <li><h3>A test fails, and is fixed</h3><p><s>{j.bad}</s><br />{j.good}</p><small>Test: {j.test.toLowerCase()}</small></li>
        <li data-person><h3>A person approves</h3><p>{j.who}</p></li>
        <li><h3>Result</h3><p>{j.out}</p><small>{j.to}</small></li>
      </ol>
      </div>
      <p className={s.lesson}><b>Lesson saved for next time:</b> {j.lesson}</p>
    </div>
  );
}
