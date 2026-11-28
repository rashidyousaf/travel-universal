import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import TravelLink from "./TravelLink";
import { motion } from "framer-motion";
import { agencyConfig as c } from "../../config/agency.config";
export function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({ eyebrow, title, description, action, to }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">
          <span />
          {eyebrow}
        </span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && (
        <Link className="text-link" to={to}>
          {action}
          <ArrowUpRight size={18} />
        </Link>
      )}
    </div>
  );
}
export function Breadcrumbs({ title }) {
  return (
    <div className="breadcrumbs">
      <Link to="/">{c.copy.labels.home}</Link>
      <ChevronRight size={13} />
      <span>{title}</span>
    </div>
  );
}
export function PageBanner({ title, description, label }) {
  return (
    <section className="page-banner">
      <div className="container">
        <Breadcrumbs title={label || title} />
        <span className="eyebrow">
          <span />
          {c.agency.tagline}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="banner-orbit" />
    </section>
  );
}
export function CTASection() {
  const s = c.copy.cta;
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">{s.eyebrow}</span>
          <h2>{s.title}</h2>
          <p>{s.description}</p>
        </div>
        <TravelLink className="button white-button">
          {s.button}
          <ArrowUpRight size={20} />
        </TravelLink>
        <span className="cta-plane" aria-hidden="true">
          ✈
        </span>
      </div>
    </section>
  );
}
export function DestinationCard({ item }) {
  return (
    <Link to={`/destinations/${item.id}`} className="destination-card">
      <img loading="lazy" src={item.image} alt={item.alt} />
      <div className="destination-shade" />
      <div className="destination-content">
        <span>{item.region}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
      <span className="round-arrow">
        <ArrowUpRight size={21} />
      </span>
    </Link>
  );
}
export function Logo() {
  return (
    <span className="logo">
      {c.agency.logo ? (
        <img src={c.agency.logo} alt={c.agency.name} />
      ) : (
        <>
          <span className="logo-symbol">
            <span className="logo-wing" />
            <span className="logo-wing second" />
            <span className="logo-dot" />
          </span>
          <span className="logo-type">
            {c.agency.shortName}
            <small>{c.agency.brandType.toUpperCase()}</small>
          </span>
        </>
      )}
    </span>
  );
}
