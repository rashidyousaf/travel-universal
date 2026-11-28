import { writeFileSync } from "node:fs";
import { agencyConfig as c } from "../src/config/agency.config.js";
const routes = [
  "/",
  "/about",
  "/services",
  "/destinations",
  "/contact",
  "/privacy-policy",
  ...[
    ["showUmrah", "/umrah-packages"],
    ["showVisa", "/visit-visa"],
    ["showFlights", "/air-ticketing"],
    ["showInternationalTours", "/international-tours"],
    ["showBlog", "/travel-journal"],
  ]
    .filter(([key]) => c.features[key])
    .map(([, route]) => route),
  ...c.destinations.map((d) => `/destinations/${d.id}`),
];
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const origin = c.siteUrl.replace(/\/$/, "");
if (origin && !/^https?:\/\//.test(origin))
  throw new Error("siteUrl must be an absolute http(s) URL");
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${origin ? routes.map((route) => `  <url><loc>${escape(origin + route)}</loc></url>`).join("\n") : "<!-- Set siteUrl in agency.config.js and rebuild to generate production URLs. -->"}\n</urlset>\n`,
);
writeFileSync(
  "public/robots.txt",
  origin
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n# Preview: configure siteUrl and rebuild before production.\n",
);
writeFileSync(
  "index.html",
  `<!doctype html>\n<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/><title>${escape(c.seo.title)}</title><meta name="description" content="${escape(c.seo.description)}"/><link rel="icon" href="${escape(c.agency.favicon)}"/><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/><link rel="preconnect" href="https://images.unsplash.com"/></head><body><div id="root"></div><script type="module" src="/src/main.jsx"></script></body></html>\n`,
);
console.log(
  origin
    ? `SEO assets generated for ${origin}`
    : "Preview SEO assets generated. Configure siteUrl before production.",
);
