import { ArrowUpRight, Check, MapPin, MoveDown, Landmark } from "lucide-react";
import { serviceIcons } from "../utils/icons";
const Icons = {
  ...serviceIcons,
  ArrowUpRight,
  Check,
  MapPin,
  MoveDown,
  Landmark,
};
import { Link } from "react-router-dom";
import { agencyConfig as c } from "../config/agency.config";
import { activeServices } from "../utils/travel";
import {
  SectionHeading,
  DestinationCard,
  CTASection,
  Reveal,
} from "../components/common/UI";
import { BookingSearch } from "../components/common/ContactForm";
import ServiceCard from "../components/services/ServiceCard";
import PackageCard from "../components/packages/PackageCard";
import WhyChooseUs from "../components/home/WhyChooseUs";
import { lazy, Suspense } from "react";
const TestimonialSlider = lazy(
  () => import("../components/home/TestimonialSlider"),
);
const TravelJournal = lazy(() => import("../components/home/TravelJournal"));
export function Hero() {
  return (
    <section className="hero">
      <img
        className="hero-image"
        src={c.hero.backgroundImage}
        alt={c.hero.alt}
        fetchPriority="high"
      />
      <div className="hero-overlay" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span />
            {c.hero.eyebrow}
          </span>
          <h1>
            {c.hero.title.split("\n").map((line, i) => (
              <span key={line} className={i === 1 ? "hero-italic" : ""}>
                {line}
              </span>
            ))}
          </h1>
          <p>{c.hero.subtitle}</p>
          <div className="hero-buttons">
            <Link to="/destinations" className="button">
              {c.hero.primaryButton}
              <Icons.ArrowUpRight size={19} />
            </Link>
            <Link to="/services" className="hero-secondary">
              {c.hero.secondaryButton}
              <Icons.ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="hero-trust">
            <span className="trust-symbol">
              <Icons.Check size={16} />
            </span>
            <span>{c.copy.labels.heroTrust}</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span className="hero-scroll">
            <Icons.MoveDown size={15} />
            {c.copy.labels.scrollDown}
          </span>
          <span className="hero-location">
            <Icons.MapPin size={17} />
            <span>
              <strong>{c.hero.location}</strong>
              <small>{c.hero.locationCaption}</small>
            </span>
          </span>
        </div>
      </div>
      <div className="hero-index">
        <span>01</span>
        <span className="index-line" />
        <span>EXPLORE THE EXTRAORDINARY</span>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      {c.features.showBookingForm && (
        <div className="container booking-wrapper">
          <BookingSearch />
        </div>
      )}
      <div
        className={`container trust-row ${!c.features.showBookingForm ? "no-booking" : ""}`}
      >
        {c.copy.trust.map((t, i) => {
          const Icon = Icons[t.icon];
          return (
            <div key={t.title}>
              <Icon size={27} strokeWidth={1.4} />
              <span>
                <strong>
                  {i === 0 && c.agency.iata ? "IATA Accredited" : t.title}
                </strong>
                <small>{t.text}</small>
              </span>
            </div>
          );
        })}
      </div>
      <section className="section destinations-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              {...c.copy.destinations}
              action={c.copy.labels.allDestinations}
              to="/destinations"
            />
          </Reveal>
          <div className="destination-grid home-destinations">
            {c.destinations
              .filter((d) => d.featured)
              .map((d) => (
                <Reveal key={d.id}>
                  <DestinationCard item={d} />
                </Reveal>
              ))}
          </div>
          <div className="destination-footnote">
            <span>{c.copy.labels.destinationFootnote}</span>
            <span>
              {c.copy.labels.destinationFootnoteLink}
              <Icons.ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              {...c.copy.services}
              action={c.copy.labels.allServices}
              to="/services"
            />
          </Reveal>
          <div className="service-grid">
            {activeServices().map((s, i) => (
              <Reveal key={s.id}>
                <ServiceCard item={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {c.features.showUmrah && (
        <section className="section umrah-section">
          <div className="container">
            <div className="umrah-intro">
              <div>
                <span className="eyebrow">
                  <span />
                  {c.copy.umrah.eyebrow}
                </span>
                <h2>{c.copy.umrah.title}</h2>
              </div>
              <div>
                <Icons.Landmark size={35} strokeWidth={1} />
                <p>{c.copy.umrah.description}</p>
                <Link className="text-link" to="/umrah-packages">
                  {c.copy.umrah.link}
                  <Icons.ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
            <div className="package-grid">
              {c.packages.map((p, i) => (
                <PackageCard item={p} index={i} key={p.id} />
              ))}
            </div>
            <p className="package-disclaimer">{c.copy.umrah.note}</p>
          </div>
        </section>
      )}
      <WhyChooseUs />
      <section className="section process-section">
        <div className="container">
          <SectionHeading {...c.copy.process} />
          <div className="process-grid">
            {c.copy.process.steps.map((s, i) => (
              <Reveal key={s.title}>
                <div className="process-number">
                  <span>0{i + 1}</span>
                  <Icons.ArrowUpRight size={20} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {c.features.showTestimonials && c.testimonials.length > 0 && (
        <Suspense fallback={null}>
          <TestimonialSlider />
        </Suspense>
      )}
      {c.features.showBlog && (
        <Suspense fallback={null}>
          <TravelJournal />
        </Suspense>
      )}
      <CTASection />
    </>
  );
}
