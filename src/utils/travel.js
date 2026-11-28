import { agencyConfig as config } from "../config/agency.config.js";
export const enabled = (item) => !item.feature || config.features[item.feature];
export const activeServices = () => config.services.filter(enabled);
export function inquiryMessage(values) {
  return [
    `Hello ${config.agency.name}, I’d like to plan a journey.`,
    ...Object.entries(values)
      .filter(([, value]) => value)
      .map(([key, value]) => `${config.copy.form[key] || key}: ${value}`),
  ].join("\n");
}
export function whatsappUrl(message) {
  const number = config.contact.whatsapp.replace(/\D/g, "");
  if (
    !config.contact.configured ||
    !/^\+?[1-9]\d{7,14}$/.test(config.contact.whatsapp)
  )
    return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
