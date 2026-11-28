import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { agencyConfig as c } from "../../config/agency.config";
import SocialIcon from "../common/SocialIcon";
import TravelLink from "../common/TravelLink";
import { Logo } from "../common/UI";
import { activeServices, enabled } from "../../utils/travel";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <Logo />
            </Link>
            <p>{c.agency.description}</p>
            <div className="social-links">
              {Object.entries(c.socialLinks)
                .filter(([, url]) => url)
                .map(([key, url]) => {
                  return (
                    <a
                      key={key}
                      href={url}
                      aria-label={key}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SocialIcon name={key} />
                    </a>
                  );
                })}
            </div>
            <span className="footer-tagline">{c.agency.tagline}</span>
          </div>
          <div>
            <h3>{c.copy.footer.quickLinks}</h3>
            {c.navigation.filter(enabled).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/privacy-policy">Privacy policy</Link>
          </div>
          <div>
            <h3>{c.copy.footer.services}</h3>
            {activeServices()
              .slice(0, 6)
              .map((s) => (
                <Link key={s.id} to={s.path}>
                  {s.title}
                </Link>
              ))}
          </div>
          <div className="footer-contact">
            <h3>{c.copy.footer.contact}</h3>
            <p>
              <MapPin size={16} />
              <span>
                {c.contact.address}
                <br />
                {c.contact.city}, {c.contact.country}
              </span>
            </p>
            <p>
              <Phone size={16} />
              {c.contact.configured ? (
                <a href={`tel:${c.contact.phone}`}>{c.contact.phone}</a>
              ) : (
                c.contact.phone
              )}
            </p>
            <p>
              <Mail size={16} />
              {c.contact.configured ? (
                <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
              ) : (
                c.contact.email
              )}
            </p>
            {!c.contact.configured && (
              <small>Contact details awaiting confirmation</small>
            )}
            <TravelLink className="footer-chat">
              {c.copy.header.whatsapp}
              <ArrowUpRight size={16} />
            </TravelLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {c.agency.name}.{" "}
            {c.copy.footer.copyright}
          </span>
          <span>{c.copy.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
