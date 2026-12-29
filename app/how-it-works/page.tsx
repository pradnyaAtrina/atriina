import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/how-it-works";
export const metadata: Metadata = { title: "How it works | Atrina", description: "How Atrina builds a shared context system and agent factories, shaped to each company." };
export default function Page() { return <SitePage {...page} />; }
