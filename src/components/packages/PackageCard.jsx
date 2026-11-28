import { Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { agencyConfig as c } from "../../config/agency.config";
export default function PackageCard({ item, index }) {
  return (
    <article className="package-card">
      <div className="package-top">
        <span>
          {item.sample ? c.copy.labels.demo : c.copy.labels.quotation}
        </span>
        <span>0{index + 1}</span>
      </div>
      <h3>{item.name}</h3>
      <span className="package-duration">{item.duration}</span>
      <p>{item.description}</p>
      <ul>
        {item.highlights.map((h) => (
          <li key={h}>
            <Check size={16} />
            {h}
          </li>
        ))}
      </ul>
      {item.makkahHotel ||
      item.madinahHotel ||
      item.accommodation ||
      item.transport ? (
        <dl>
          {[
            ["Makkah hotel", item.makkahHotel],
            ["Madinah hotel", item.madinahHotel],
            ["Accommodation", item.accommodation],
            ["Transport", item.transport],
          ]
            .filter(([, value]) => value)
            .map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
      ) : (
        <p className="package-note">{c.copy.labels.packageDetails}</p>
      )}
      <div className="package-bottom">
        <strong>{item.price || c.copy.labels.quotation}</strong>
        <Link
          to={`/contact?service=umrah&package=${item.id}`}
          aria-label={`${c.copy.labels.inquire}: ${item.name}`}
        >
          <ArrowUpRight size={21} />
        </Link>
      </div>
    </article>
  );
}
