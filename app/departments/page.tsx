import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/departments";
export const metadata: Metadata = { title: "Departments | Atrina", description: "What feeds each agent factory, what it prepares and who decides, for eleven departments." };
export default function Page() { return <SitePage {...page} />; }
