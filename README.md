# White-label travel agency website

A responsive React + Vite website, initially configured for Nice Way Travel. JSX and JavaScript only. Includes Tailwind CSS, React Router, Lucide icons, Framer Motion, React Helmet Async and Swiper.

## Run locally

Requires Node.js 22.12+ or 24 and npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

On Windows PowerShell with restricted script execution, use `npm.cmd` instead of `npm`. The production output is `dist/`.

## Onboard another agency

1. Edit **`src/config/agency.config.js`**. Change `agency`, `branding`, `contact`, `socialLinks`, `hero`, `navigation`, `seo`, `siteUrl` and `copy`. No component changes are required for a new agency.
2. Add licensed assets under `public/images/`. Set `agency.logo`, `agency.favicon`, `hero.backgroundImage`, `hero.alt`, and the destination images. With an empty logo path, the site renders a configurable text wordmark and abstract symbol. Replace the supplied favicon for each agency.
3. Replace `services`, `destinations`, `packages`, `testimonials` and `journal`. Defaults live in `src/data/`; import your own data or define arrays directly in the configuration. Feature keys on services and navigation entries control visibility.
4. Set a real international WhatsApp number, phone, email and office details. Then set `contact.configured: true`. Placeholder contacts cannot send inquiries. Empty social links and map links remain hidden.
5. Set `siteUrl` to the full production origin, such as `https://your-agency.com`, with no subdirectory. `prebuild` generates the initial HTML metadata, robots.txt and sitemap.xml from the configuration. Without a production origin, robots.txt blocks indexing and the sitemap has no invented URLs.
6. Set `agency.iata: true` only after verifying accreditation. It defaults to false. Never publish invented reviews, package prices, hotels, airlines or inclusions. Prices are shown only when populated; include currency in the supplied price string.
7. Replace sample packages with approved agency inventory. Defaults are clearly labeled sample formats with no promised inclusions. Replace demo testimonials with permission-approved reviews (`demo: false`) or disable the section.
8. Review the configurable privacy policy for the agency’s actual practices before launch. The included policy is starter content.
9. Build and deploy `dist/`. A new agency can use the same components and code unchanged.

Brand colors and font families become CSS variables. The included Inter, Poppins and decorative DM Serif Display fonts are hosted locally under `public/fonts/`, with their licenses. Set `branding.fontStylesheet` to your own stylesheet when changing fonts, or clear it to load the configured heading and body families through Google Fonts. Initial Unsplash photography is also hosted locally; asset credits are in `public/images/CREDITS.txt`. Images below the hero load lazily. Set `sample: false` on approved production packages to remove the sample badge, and update the configurable package disclaimer.

## Features

`showUmrah`, `showVisa`, `showFlights`, `showHotels`, and `showInternationalTours` filter service cards and relevant navigation. Dedicated feature routes are unavailable when disabled. `showTestimonials`, `showBookingForm` and `showBlog` control those sections. `showBlog` enables the travel journal and `/travel-journal`; it defaults to false. Add a journal navigation entry if desired.

Disabling `showBookingForm` removes inquiry forms; configured direct contact and WhatsApp links remain available. `showHotels` controls the hotel service; there is no separate hotel availability page. No features pretend to offer live flight or hotel inventory.

## Routes

`/`, `/about`, `/services`, `/umrah-packages`, `/international-tours`, `/visit-visa`, `/air-ticketing`, `/destinations`, `/destinations/:id`, `/contact`, `/privacy-policy`, optional `/travel-journal`, and a 404 fallback. Shared header, footer, cards, banners, breadcrumbs and inquiry components keep agency branding consistent.

## Inquiry behavior

The quick planning form and full contact form use native required-field, email, date and traveler-count validation. Submission formats a message and opens `wa.me` with the configured number. The visitor must press Send inside WhatsApp. Confirmation means the message is prepared, not delivered. A fallback link appears if a popup was blocked.

Package and destination links prefill the form. Name, phone, departure, destination, date, party size, service and optional message are included; email is optional. Nothing is saved to a server or browser storage. The website does not send email or implement a booking engine, payments, or customer accounts.

## Deployment

Deploy `dist/` to any static host supporting SPA fallback. For Netlify or Cloudflare Pages, `public/_redirects` supplies the fallback. For Vercel, add a rewrite from all non-file paths to `/index.html`. For Nginx, use `try_files $uri $uri/ /index.html;`. For Apache, configure an equivalent rewrite. Direct visits and refreshes on every React Router route must serve index.html.

Page titles, descriptions, Open Graph fields, canonical URLs and TravelAgency JSON-LD are set on navigation. As requested, this is a client-rendered SPA; social crawlers that do not run JavaScript receive the agency-wide metadata in index.html. Per-route social previews would require an optional prerendering workflow.

## Validation

```sh
npm test
npm run build
```

Playwright uses the installed Windows Chrome executable by default. Set `BROWSER_PATH` to your Chromium-compatible executable on other machines. No browser download is needed on this workstation. Tests cover routes, page metadata, 360–1440 px widths, mobile navigation, native required fields, destination/package prefill, placeholder safeguards, WhatsApp message generation and white-label feature switches. The WhatsApp test intercepts the browser open call; it sends no message. Screenshots are saved under ignored `test-results/`.

Use `npm run format` to format source and documentation. Build output, caches and test artifacts are excluded from version control.
