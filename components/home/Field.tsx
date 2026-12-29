"use client";
import { useState } from "react";
import s from "./home.module.css";

const departments = [
  ["Sales", "sales", "Visits chosen from memory", "The best route, with reasons"],
  ["Marketing", "marketing", "One big bet a quarter", "Many ideas tested at once"],
  ["Finance", "finance", "Everything lands at month end", "A close that runs all month"],
  ["Human resources", "human", "Questions wait in a pile", "Answers in minutes"],
  ["Learning", "learning", "One course a year", "Practice inside the work"],
  ["Supply chain", "supply", "Found when the order fails", "Corrected before it runs short"],
  ["Manufacturing", "manufacturing", "Fixes live in a few heads", "Know-how shared, faults caught"],
  ["Distribution", "distribution", "Only the top few get attention", "Every distributor looked after"],
  ["Technology", "technology", "One long queue", "Work runs in parallel"],
  ["Product", "product", "Notes in many places", "One goal, one full specification"],
  ["Specialists", "specialist", "One expert, one queue", "Many options, one expert choice"],
];

export default function Field() {
  const [picked, setPicked] = useState(0);
  const [name, id, today, after] = departments[picked];
  return (
    <div className={s.field}>
      <div className={s.marks} data-stage data-picked={picked} role="group" aria-label="Choose a department">
        {departments.map(([label], i) => (
          <button key={label} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            <i data-slot />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className={s.swap} aria-live="polite" data-still>
        <p key={id}><b>{name} today</b>{today}</p>
        <p key={id + 2}><b>With an agent factory</b>{after}</p>
        <a href={`/departments#${id}`}>See how<span className={s.sr}> {name} works</span></a>
      </div>
    </div>
  );
}
