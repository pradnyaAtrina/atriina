import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/privacy-policy";
export const metadata: Metadata = { title: "Privacy policy | Atrina", description: "What Atrina collects on this website, why, and how to have it corrected or deleted." };
export default function Page() { return <SitePage {...page} />; }
