import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/terms-conditions";
export const metadata: Metadata = { title: "Terms and conditions | Atrina", description: "The rules for using the Atrina website." };
export default function Page() { return <SitePage {...page} />; }
