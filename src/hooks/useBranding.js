import { useEffect } from "react";
import { agencyConfig as c } from "../config/agency.config";
export default function useBranding() {
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(c.branding)
      .filter(([key]) => key !== "fontStylesheet")
      .forEach(([key, value]) => root.style.setProperty(`--${key}`, value));
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      c.branding.fontStylesheet ||
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(c.branding.headingFont)}:wght@400;500;600;700&family=${encodeURIComponent(c.branding.bodyFont)}:wght@400;500;600;700&display=swap`;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);
}
