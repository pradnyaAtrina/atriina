import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = SITE_URL
  ? { metadataBase: new URL(SITE_URL), robots: { index: true, follow: true } }
  : { robots: { index: false, follow: false } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head><link rel="stylesheet" href="/assets/fonts.css" /></head><body>{children}</body></html>);
}
