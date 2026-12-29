import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/results";
export const metadata: Metadata = { title: "Results and return | Atrina", description: "What Atrina has delivered so far, independent benchmarks, and a way to estimate your return." };
export default function Page() { return <SitePage {...page} />; }
