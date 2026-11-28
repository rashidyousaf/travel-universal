import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  MapPin,
  Users,
  CalendarDays,
  Plane,
  Send,
} from "lucide-react";
import { agencyConfig as c } from "../../config/agency.config";
import {
  activeServices,
  inquiryMessage,
  whatsappUrl,
} from "../../utils/travel";
export function ContactForm({ compact = false }) {
  const [search] = useSearchParams();
  const [status, setStatus] = useState("");
  const [readyUrl, setReadyUrl] = useState("");
  const f = c.copy.form;
  const fields = compact
    ? ["destination", "departure", "date", "travelers", "service"]
    : [
        "name",
        "phone",
        "email",
        "destination",
        "departure",
        "date",
        "travelers",
        "service",
        "message",
      ];
  const icons = {
    destination: MapPin,
    departure: Plane,
    date: CalendarDays,
    travelers: Users,
  };
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (search.get("package"))
      data.package =
        c.packages.find((p) => p.id === search.get("package"))?.name ||
        search.get("package");
    const url = whatsappUrl(inquiryMessage(data));
    if (!url) {
      setStatus(f.invalidContact);
      return;
    }
    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus(f.success);
  }
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return (
    <form
      className={`inquiry-form ${compact ? "booking-search" : "full-form"}`}
      onSubmit={submit}
    >
      {compact && (
        <div className="booking-title">
          <span>
            <Plane size={17} />
            {c.copy.header.contact}
          </span>
          <small>{f.disclaimer}</small>
        </div>
      )}
      <div className="form-fields">
        {fields.map((key) => {
          const Icon = icons[key];
          return (
            <label
              key={key}
              className={key === "message" ? "message-field" : ""}
            >
              <span>
                {Icon && <Icon size={15} />} {f[key]}
              </span>
              {key === "destination" ? (
                <select
                  name={key}
                  required
                  defaultValue={search.get("destination") || ""}
                >
                  <option value="" disabled>
                    Select destination
                  </option>
                  {c.destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                  <option value="Other destination">Somewhere else</option>
                </select>
              ) : key === "service" ? (
                <select
                  name={key}
                  required
                  defaultValue={search.get("service") || ""}
                >
                  <option value="" disabled>
                    Select service
                  </option>
                  {activeServices().map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              ) : key === "message" ? (
                <textarea
                  name={key}
                  rows={4}
                  placeholder="Your ideas, preferences, or questions…"
                />
              ) : (
                <input
                  name={key}
                  type={
                    key === "date"
                      ? "date"
                      : key === "travelers"
                        ? "number"
                        : key === "email"
                          ? "email"
                          : key === "phone"
                            ? "tel"
                            : "text"
                  }
                  required={key !== "email"}
                  min={
                    key === "date"
                      ? minDate
                      : key === "travelers"
                        ? 1
                        : undefined
                  }
                  max={key === "travelers" ? 99 : undefined}
                  minLength={key === "phone" ? 7 : undefined}
                  pattern={
                    key === "phone"
                      ? "\\+?[0-9\\s]{7,20}"
                      : key === "name" || key === "departure"
                        ? ".*\\S.*"
                        : undefined
                  }
                  autoComplete={
                    key === "name"
                      ? "name"
                      : key === "phone"
                        ? "tel"
                        : key === "email"
                          ? "email"
                          : undefined
                  }
                  defaultValue={key === "travelers" ? 2 : undefined}
                  placeholder={
                    key === "departure"
                      ? "Your city"
                      : key === "name"
                        ? "Your full name"
                        : key === "phone"
                          ? "+92…"
                          : key === "email"
                            ? "you@example.com"
                            : ""
                  }
                />
              )}
            </label>
          );
        })}
        {compact && (
          <button className="button" type="submit">
            {f.submit}
            <ArrowUpRight size={18} />
          </button>
        )}
      </div>
      {!compact && (
        <>
          <p className="form-note">{f.disclaimer}</p>
          <button className="button" type="submit">
            {f.submit}
            <Send size={17} />
          </button>
        </>
      )}
      {status && (
        <div className="form-status" role="status">
          {status}
          {readyUrl && (
            <a href={readyUrl} target="_blank" rel="noreferrer">
              Open WhatsApp <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </form>
  );
}
export const BookingSearch = () => <ContactForm compact />;
