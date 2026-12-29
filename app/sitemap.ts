import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const paths = [
  "/", "/how-it-works", "/departments", "/wealth-management", "/results", "/results-consumer-goods",
  "/results-wealth-management", "/working-together", "/our-team", "/contact-us", "/privacy-policy", "/terms-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_URL ? paths.map((path) => ({ url: SITE_URL + path })) : [];
}
