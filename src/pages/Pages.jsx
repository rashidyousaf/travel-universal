import { Link, useParams } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { agencyConfig as c } from "../config/agency.config";
import { activeServices } from "../utils/travel";
import {
  PageBanner,
  DestinationCard,
  CTASection,
  SectionHeading,
} from "../components/common/UI";
import { ContactForm } from "../components/common/ContactForm";
import ServiceCard from "../components/services/ServiceCard";
import PackageCard from "../components/packages/PackageCard";
import WhyChooseUs from "../components/home/WhyChooseUs";
export function About() {
  return (
    <>
      <PageBanner {...c.copy.about} label="About us" />
      <section className="section">
        <div className="container about-story">
          <span className="eyebrow">{c.agency.name}</span>
          <h2>{c.agency.tagline}</h2>
          <p>{c.copy.about.body}</p>
        </div>
      </section>
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
export function Services() {
  return (
    <>
      <PageBanner
        title={c.copy.labels.serviceTitle}
        description={c.copy.labels.serviceDescription}
        label="Services"
      />
      <section className="section">
        <div className="container service-grid">
          {activeServices().map((s, i) => (
            <ServiceCard item={s} index={i} key={s.id} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
export function Destinations({ tours = false }) {
  return (
    <>
      <PageBanner
        title={
          tours ? c.copy.labels.toursTitle : c.copy.labels.destinationTitle
        }
        description={
          tours
            ? c.copy.labels.toursDescription
            : c.copy.labels.destinationDescription
        }
        label={tours ? "International tours" : "Destinations"}
      />
      <section className="section">
        <div className="container destination-grid all-destinations">
          {c.destinations.map((d) => (
            <DestinationCard key={d.id} item={d} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
export function DestinationDetail() {
  const { id } = useParams();
  const d = c.destinations.find((x) => x.id === id);
  if (!d) return <NotFound />;
  return (
    <>
      <PageBanner title={d.name} description={d.description} label={d.name} />
      <section className="section">
        <div className="container destination-detail">
          <img src={d.image} alt={d.alt} />
          <div>
            <span className="eyebrow">{d.region}</span>
            <h2>{d.description}</h2>
            <p>{c.copy.labels.toursDescription}</p>
            <Link
              to={`/contact?destination=${encodeURIComponent(d.name)}`}
              className="button"
            >
              {c.copy.labels.inquire}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
export function Packages() {
  return (
    <>
      <PageBanner
        title={c.copy.labels.packagesTitle}
        description={c.copy.labels.packagesDescription}
        label="Umrah packages"
      />
      <section className="section">
        <div className="container">
          <div className="package-grid">
            {c.packages.map((p, i) => (
              <PackageCard key={p.id} item={p} index={i} />
            ))}
          </div>
          <p className="package-disclaimer">{c.copy.umrah.note}</p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
export function TravelService({ visa = false }) {
  return (
    <>
      <PageBanner
        title={visa ? c.copy.labels.visaTitle : c.copy.labels.flightsTitle}
        description={
          visa
            ? c.copy.labels.visaDescription
            : c.copy.labels.flightsDescription
        }
        label={visa ? "Visit visa" : "Air ticketing"}
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <SectionHeading {...c.copy.process} />
            {c.copy.process.steps.map((s, i) => (
              <div className="service-step" key={s.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          {c.features.showBookingForm ? (
            <ContactForm />
          ) : (
            <Link className="button" to="/contact">
              {c.copy.header.contact}
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
export function Contact() {
  return (
    <>
      <PageBanner {...c.copy.contact} label="Contact us" />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-details">
            <span className="eyebrow">{c.agency.tagline}</span>
            <h2>{c.copy.header.contact}</h2>
            <p>{c.copy.contact.description}</p>
            {!c.contact.configured && (
              <div className="contact-notice">
                {c.copy.contact.placeholderNotice}
              </div>
            )}
            <div>
              <MapPin />
              <span>
                <strong>Come say hello</strong>
                {c.contact.address}
                <br />
                {c.contact.city}, {c.contact.country}
              </span>
            </div>
            <div>
              <Phone />
              <span>
                <strong>Give us a call</strong>
                {c.contact.configured ? (
                  <a href={`tel:${c.contact.phone}`}>{c.contact.phone}</a>
                ) : (
                  c.contact.phone
                )}
              </span>
            </div>
            <div>
              <Mail />
              <span>
                <strong>Write to us</strong>
                {c.contact.configured ? (
                  <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
                ) : (
                  c.contact.email
                )}
              </span>
            </div>
            {c.contact.configured && (
              <a
                className="text-link"
                href={`https://wa.me/${c.contact.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                {c.copy.header.whatsapp}
              </a>
            )}
            {c.contact.mapUrl && (
              <a
                className="text-link"
                href={c.contact.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on map
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
          {c.features.showBookingForm && <ContactForm />}
        </div>
      </section>
    </>
  );
}
export function Privacy() {
  return (
    <>
      <PageBanner {...c.copy.privacy} label="Privacy policy" />
      <article className="container policy section">
        {c.copy.privacy.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </article>
    </>
  );
}
export function NotFound() {
  return (
    <section className="not-found container">
      <span className="eyebrow">404</span>
      <h1>{c.copy.labels.notFound}</h1>
      <Link to="/" className="button">
        {c.copy.labels.returnHome}
        <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}
