import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/contact-us";
export const metadata: Metadata = { title: "Contact | Atrina", description: "Book a 30-minute call with Atrina, or write to us about one goal that keeps slipping." };
export default function Page() { return <SitePage {...page} />; }
