import { ArrowUpRight } from "lucide-react";
import { serviceIcons } from "../../utils/icons";
import { Link } from "react-router-dom";
export default function ServiceCard({ item, index }) {
  const Icon = serviceIcons[item.icon] || serviceIcons.Compass;
  return (
    <Link to={item.path} className="service-card">
      <div className="service-card-top">
        <span className="service-icon">
          <Icon size={26} strokeWidth={1.5} />
        </span>
        <span className="service-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <ArrowUpRight className="service-arrow" size={19} />
    </Link>
  );
}
