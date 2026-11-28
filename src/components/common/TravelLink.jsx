import { Link } from "react-router-dom";
import { agencyConfig as c } from "../../config/agency.config";
import { whatsappUrl } from "../../utils/travel";
export default function TravelLink({ children, ...props }) {
  const url = whatsappUrl(
    `Hello ${c.agency.name}, I’d like to plan a journey.`,
  );
  return url ? (
    <a href={url} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  ) : (
    <Link to="/contact" {...props}>
      {children}
    </Link>
  );
}
