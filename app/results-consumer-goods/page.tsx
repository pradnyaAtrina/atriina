import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/results-consumer-goods";
export const metadata: Metadata = { title: "Consumer goods case | Atrina", description: "How a national consumer goods company moved 10,000 field staff onto one sales system." };
export default function Page() { return <SitePage {...page} />; }
