/** Set SITE_URL only on the live site. Without it, search engines are told not to index any page. */
export const SITE_URL = process.env.SITE_URL?.trim().replace(/\/+$/, "") || "";
