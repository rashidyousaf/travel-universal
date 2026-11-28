import { agencyConfig as c } from "../../config/agency.config";
import { SectionHeading } from "../common/UI";
export default function TravelJournal() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading {...c.copy.journal} />
        <div className="journal-grid">
          {c.journal.map((j) => (
            <article className="journal-card" key={j.id}>
              <span className="eyebrow">{j.category}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
