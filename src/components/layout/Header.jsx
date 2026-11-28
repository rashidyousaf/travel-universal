import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  MessageCircle,
  Globe2,
} from "lucide-react";
import TravelLink from "../common/TravelLink";
import { Logo } from "../common/UI";
import { agencyConfig as c } from "../../config/agency.config";
import { activeServices, enabled } from "../../utils/travel";
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const close = () => setOpen(false);
  return (
    <header
      className={`site-header ${scrolled || location.pathname !== "/" ? "solid" : ""}`}
    >
      <div className="topbar">
        <div className="container">
          <span>
            <Globe2 size={13} />
            {c.copy.header.note}
          </span>
          <span>
            {c.agency.tagline}
            <span className="topbar-dot" />
            {c.contact.country}
          </span>
        </div>
      </div>
      <div className="container main-nav">
        <Link to="/" onClick={close} aria-label={c.agency.name}>
          <Logo />
        </Link>
        <nav
          aria-label="Main navigation"
          className={open ? "nav-links open" : "nav-links"}
        >
          {c.navigation.filter(enabled).map((n) =>
            n.dropdown ? (
              <div className="nav-dropdown" key={n.to}>
                <NavLink to={n.to} onClick={close}>
                  {n.label}
                  <ChevronDown size={12} />
                </NavLink>
                <div className="dropdown-content">
                  {activeServices().map((s) => (
                    <Link key={s.id} to={s.path} onClick={close}>
                      {s.title}
                      <ArrowUpRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink key={n.to} to={n.to} onClick={close}>
                {n.label}
              </NavLink>
            ),
          )}
          <Link to="/contact" onClick={close} className="mobile-contact">
            {c.copy.header.whatsapp}
            <ArrowUpRight size={16} />
          </Link>
        </nav>
        <TravelLink className="header-cta">
          <MessageCircle size={17} />
          {c.copy.header.whatsapp}
          <ArrowUpRight size={15} />
        </TravelLink>
        <button
          className="menu-toggle"
          aria-label={open ? c.copy.labels.close : c.copy.labels.menu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
