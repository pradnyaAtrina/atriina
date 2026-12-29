import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/results-wealth-management";
export const metadata: Metadata = { title: "Wealth management case | Atrina", description: "How a wealth management company in India learned to build with AI." };
export default function Page() { return <SitePage {...page} />; }
