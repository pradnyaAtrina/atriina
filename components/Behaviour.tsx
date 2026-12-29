"use client";
import { useEffect } from "react";

/** Loads the page's interactive scripts in order. */
export default function Behaviour({ scripts }: { scripts: string[] }) {
  useEffect(() => {
    const w = window as unknown as { __loaded?: boolean };
    if (!w.__loaded) {
      w.__loaded = true;
      scripts.forEach((src) => {
        const s = document.createElement("script");
        s.src = src; s.async = false;
        document.body.appendChild(s);
      });
    }
  }, [scripts]);
  return null;
}
