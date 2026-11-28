import { Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { agencyConfig as c } from "../../config/agency.config";
import { SectionHeading, Reveal } from "../common/UI";
export default function WhyChooseUs() {
  const s = c.copy.why;
  return (
    <section className="section why-section">
      <div className="container why-grid">
        <Reveal className="why-image">
          <img loading="lazy" src={c.copy.about.image} alt={c.copy.about.alt} />
          <div className="image-note">
            <span className="note-spark">✳</span>
            <strong>{c.agency.tagline}</strong>
            <span>{c.copy.about.imageNote}</span>
          </div>
        </Reveal>
        <Reveal className="why-copy">
          <SectionHeading {...s} />
          <div className="why-items">
            {s.items.map((x) => (
              <div key={x.title}>
                <span>
                  <Check size={17} />
                </span>
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link className="text-link" to="/about">
            {s.link}
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
