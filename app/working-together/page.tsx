import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/working-together";
export const metadata: Metadata = { title: "Working together | Atrina", description: "A typical 24-week plan, and controls in place before the first run." };
export default function Page() { return <SitePage {...page} />; }
