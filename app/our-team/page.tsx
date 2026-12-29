import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/our-team";
export const metadata: Metadata = { title: "Team | Atrina", description: "A small, senior team that joins yours, builds with it and leaves it able to run." };
export default function Page() { return <SitePage {...page} />; }
