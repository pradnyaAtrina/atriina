import type { Metadata } from "next";
import SitePage from "@/components/SitePage";
import page from "@/content/terms-conditions";

export const metadata: Metadata = { title: "Page not found | Atrina" };

const pad = "padding:clamp(52px,8vw,120px) clamp(20px,5vw,72px)";
const main = `<main id="main"><section style="background:#ff6a3d;color:#0f2624;${pad}">
<div style="max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:28px;align-items:flex-start">
<h1 style="font-family:'Funnel Display','Avenir Next',Arial,sans-serif;font-weight:500;letter-spacing:-0.02em;margin:0;font-size:clamp(42px,5.8vw,82px);line-height:1">Page not found</h1>
<p style="margin:0;font-size:20px;line-height:1.55;max-width:52ch">This page does not exist or has moved.</p>
<a href="/" style="display:inline-flex;align-items:center;min-height:52px;padding:0 26px;border-radius:26px;background:#0f2624;color:#ffffff;text-decoration:none;font-size:17px;font-weight:500">Go to the homepage</a>
</div></section></main>`;

// Stretches the orange section so the footer sits at the bottom of the window.
const css = page.css + `
[data-app="page"]{display:flex;flex-direction:column;min-height:100vh;min-height:100svh}
#main{flex:1;display:flex}#main>section{flex:1;display:flex;align-items:center}#main>section>div{width:100%}`;

// Reuses the header, footer and styles of an existing page.
const body = page.body.replace(/<main[\s\S]*<\/main>/, () => main);

export default function NotFound() {
  return <SitePage {...page} css={css} body={body} />;
}
