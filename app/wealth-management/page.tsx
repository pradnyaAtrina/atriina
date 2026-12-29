import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/wealth-management";
export const metadata: Metadata = { title: "Wealth management | Atrina", description: "One place where wealth advisors see the client, the research and what has worked for others." };
export default function Page() { return <SitePage {...page} />; }
