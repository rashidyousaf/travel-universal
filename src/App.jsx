import useBranding from "./hooks/useBranding";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { ArrowUp, MessageCircle } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { agencyConfig as c } from "./config/agency.config";
import TravelLink from "./components/common/TravelLink";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import { PageBanner } from "./components/common/UI";
const loadPage = (name) =>
  lazy(() =>
    import("./pages/Pages").then((module) => ({ default: module[name] })),
  );
const About = loadPage("About"),
  Services = loadPage("Services"),
  Destinations = loadPage("Destinations"),
  DestinationDetail = loadPage("DestinationDetail"),
  Packages = loadPage("Packages"),
  TravelService = loadPage("TravelService"),
  Contact = loadPage("Contact"),
  Privacy = loadPage("Privacy"),
  NotFound = loadPage("NotFound");
const TravelJournal = lazy(() => import("./components/home/TravelJournal"));
import "./styles/index.css";
function SEO() {
  const { pathname } = useLocation();
  const titles = {
    "/": c.seo.title,
    "/about": `About | ${c.agency.name}`,
    "/services": `Travel services | ${c.agency.name}`,
    "/destinations": `Destinations | ${c.agency.name}`,
    "/international-tours": `International tours | ${c.agency.name}`,
    "/umrah-packages": `Umrah packages | ${c.agency.name}`,
    "/visit-visa": `Visit visa assistance | ${c.agency.name}`,
    "/air-ticketing": `Air ticketing | ${c.agency.name}`,
    "/contact": `Contact | ${c.agency.name}`,
    "/privacy-policy": `Privacy policy | ${c.agency.name}`,
    "/travel-journal": `Travel journal | ${c.agency.name}`,
  };
  const d = c.destinations.find((d) => pathname === `/destinations/${d.id}`);
  const title = d
    ? `${d.name} | ${c.agency.name}`
    : titles[pathname] || `Page not found | ${c.agency.name}`;
  const descriptions = {
    "/about": c.copy.about.description,
    "/services": c.copy.labels.serviceDescription,
    "/destinations": c.copy.labels.destinationDescription,
    "/international-tours": c.copy.labels.toursDescription,
    "/umrah-packages": c.copy.labels.packagesDescription,
    "/visit-visa": c.copy.labels.visaDescription,
    "/air-ticketing": c.copy.labels.flightsDescription,
    "/contact": c.copy.contact.description,
    "/privacy-policy": c.copy.privacy.description,
  };
  const description =
    d?.description || descriptions[pathname] || c.seo.description;
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: c.agency.name,
    description: c.agency.description,
    ...(c.siteUrl ? { url: c.siteUrl } : {}),
    ...(c.contact.configured
      ? {
          telephone: c.contact.phone,
          email: c.contact.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: c.contact.address,
            addressLocality: c.contact.city,
            addressCountry: c.contact.country,
          },
        }
      : {}),
  };
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={c.seo.keywords.join(", ")} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta
        property="og:image"
        content={
          c.siteUrl
            ? new URL(c.hero.backgroundImage, c.siteUrl).href
            : c.hero.backgroundImage
        }
      />
      <meta property="og:site_name" content={c.agency.name} />
      {c.siteUrl && (
        <link
          rel="canonical"
          href={`${c.siteUrl.replace(/\/$/, "")}${pathname}`}
        />
      )}
      <link rel="icon" href={c.agency.favicon} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export function WhatsAppButton() {
  return (
    <TravelLink className="whatsapp-float" aria-label={c.copy.header.whatsapp}>
      <MessageCircle size={24} />
      <span>{c.copy.header.whatsapp}</span>
    </TravelLink>
  );
}
function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <SEO />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense
          fallback={
            <div className="page-loading" role="status">
              Loading your next destination…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            {c.features.showInternationalTours && (
              <Route
                path="/international-tours"
                element={<Destinations tours />}
              />
            )}
            {c.features.showUmrah && (
              <Route path="/umrah-packages" element={<Packages />} />
            )}
            {c.features.showVisa && (
              <Route path="/visit-visa" element={<TravelService visa />} />
            )}
            {c.features.showFlights && (
              <Route path="/air-ticketing" element={<TravelService />} />
            )}
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
            <Route
              path="/travel-journal"
              element={
                c.features.showBlog ? (
                  <>
                    <PageBanner
                      title={c.copy.journal.title}
                      description={c.copy.journal.eyebrow}
                    />
                    <TravelJournal />
                  </>
                ) : (
                  <NotFound />
                )
              }
            />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <button
        className="back-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={c.copy.labels.scroll}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
export default function App() {
  useBranding();
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
