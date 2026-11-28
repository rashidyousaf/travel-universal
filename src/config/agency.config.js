import { services } from "../data/services.js";
import { destinations } from "../data/destinations.js";
import { packages } from "../data/packages.js";
import { testimonials } from "../data/testimonials.js";
import { journal } from "../data/journal.js";

export const agencyConfig = {
  agency: {
    name: "Nice Way Travel",
    shortName: "Nice Way",
    tagline: "Your Journey, Our Care.",
    description:
      "Thoughtfully planned journeys. Personal care, every step of the way.",
    brandType: "Travel Agency",
    iata: false,
    logo: "/images/logo-niceway.jpg",
    favicon: "/images/logo-niceway.jpg",
  },
  branding: {
    primary: "#F58220",
    secondary: "#0D1B3E",
    accent: "#FFFFFF",
    background: "#F8FAFC",
    text: "#172033",
    headingFont: "Poppins",
    fontStylesheet: "/fonts/fonts.css",
    bodyFont: "Inter",
  },
  contact: {
    phone: "+92-323-4981250",
    whatsapp: "+923234981250",
    email: "niceway_travel@hotmail.com",
    address: "26/C, 26-Abbot Road Lahore",
    city: "Lahore",
    country: "Pakistan",
    mapUrl: "",
    configured: true,
  },
  socialLinks: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
    linkedin: "",
  },
  siteUrl: "",
  hero: {
    eyebrow: "A WORLD OF EXPERIENCES AWAITS",
    title: "Extraordinary places.\nYour kind of journey.",
    subtitle:
      "From sacred journeys to faraway adventures, discover a world of possibilities — with someone who cares about every detail.",
    backgroundImage: "/images/hero.jpg",
    primaryButton: "Explore destinations",
    secondaryButton: "Discover our services",
    location: "Alpine escapes, Italy",
    locationCaption: "A little inspiration for your next escape",
    alt: "A wooden boat on a turquoise lake beneath alpine mountains",
  },
  navigation: [
    { label: "Home", to: "/" },
    { label: "About us", to: "/about" },
    { label: "Services", to: "/services", dropdown: true },
    { label: "Umrah packages", to: "/umrah-packages", feature: "showUmrah" },
    { label: "Destinations", to: "/destinations" },
    { label: "Contact", to: "/contact" },
  ],
  features: {
    showUmrah: true,
    showVisa: true,
    showFlights: true,
    showHotels: true,
    showInternationalTours: true,
    showTestimonials: true,
    showBlog: false,
    showBookingForm: true,
  },
  seo: {
    title: "Nice Way Travel | Umrah & Worldwide Travel",
    description:
      "Discover personalized Umrah journeys, visit visa assistance, air ticketing and worldwide travel with Nice Way Travel.",
    keywords: ["Nice Way Travel", "Umrah Packages", "Travel Agency Pakistan"],
  },
  copy: {
    journal: {
      eyebrow: "A LITTLE TRAVEL INSPIRATION",
      title: "Notes for the journey.",
    },
    header: {
      note: "Every great journey begins with a little inspiration.",
      contact: "Let’s plan your journey",
      whatsapp: "Let’s talk travel",
    },
    destinations: {
      eyebrow: "FIND YOUR SOMEWHERE",
      title: "Where will your curiosity take you?",
      description:
        "Iconic cities, quiet escapes, and places you’ve always dreamed of. Your next chapter starts here.",
    },
    services: {
      eyebrow: "THE DETAILS? LEAVE THEM TO US.",
      title: "You dream it. We plan it.",
      description:
        "A complete world of travel services, with a personal touch.",
    },
    umrah: {
      eyebrow: "A JOURNEY CLOSE TO THE HEART",
      title: "A sacred journey.\nThoughtfully cared for.",
      description:
        "Give your spiritual journey the attention it deserves. Share your preferred dates and needs, and we’ll help you explore an Umrah plan that feels right for you.",
      note: "Sample package formats. Hotels, availability, inclusions and prices are confirmed in your personal quotation.",
      link: "Explore Umrah journeys",
    },
    why: {
      eyebrow: "MORE THAN A BOOKING",
      title: "Good journeys start\nwith the right people.",
      description:
        "There’s a person behind every itinerary. We take the time to understand yours, so you can look forward to the journey.",
      link: "Get to know us",
      items: [
        {
          title: "Personal, from the very start",
          text: "Travel plans shaped around your interests, pace and priorities.",
        },
        {
          title: "Clarity at every step",
          text: "Straightforward guidance and clear quotations before you book.",
        },
        {
          title: "Support you can come back to",
          text: "A dedicated point of contact for your travel questions.",
        },
        {
          title: "Your journey, your way",
          text: "Flexible planning for solo escapes, family holidays and group travel.",
        },
      ],
    },
    process: {
      eyebrow: "FROM SOMEDAY TO LET’S GO",
      title: "Your journey, made simple.",
      steps: [
        {
          title: "Pick your place",
          text: "Find a destination that speaks to you.",
        },
        {
          title: "Tell us your plans",
          text: "Share your dates, preferences and travel needs.",
        },
        {
          title: "Make it yours",
          text: "Explore a personal plan and clear quotation.",
        },
        {
          title: "Ready, set, travel",
          text: "Confirm the details and start looking forward.",
        },
      ],
    },
    testimonials: {
      eyebrow: "TRAVEL STORIES",
      title: "Every journey has a story.",
      disclaimer:
        "Design preview · Illustrative testimonials, not verified customer reviews.",
    },
    cta: {
      eyebrow: "LET’S MAKE YOUR SOMEDAY HAPPEN",
      title: "Your next great story\nstarts with a conversation.",
      description:
        "A family getaway, a sacred journey, or something entirely your own. Tell us what you have in mind.",
      button: "Plan my journey",
    },
    about: {
      title: "Travel feels better with someone who cares.",
      description:
        "From the first idea to the final itinerary, we help bring your travel plans together.",
      body: "Our approach is simple: listen first, plan thoughtfully, and communicate clearly. Whether you’re preparing for Umrah, visiting family, or discovering a new corner of the world, we help you explore the options and make informed decisions.",
      image: "/images/about.jpg",
      alt: "Dramatic mountain peaks above a green valley",
      imageNote: "Every detail. Every destination.",
    },
    contact: {
      title: "Let’s plan something wonderful.",
      description:
        "Tell us a little about the journey you have in mind. We’ll help with the next steps.",
      placeholderNotice:
        "Agency contact information is awaiting confirmation. This preview cannot send inquiries until real contact details are configured.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How this website handles your travel inquiries.",
      sections: [
        {
          title: "Information you share",
          text: "The inquiry form prepares the contact and travel information you enter for sharing through WhatsApp. This website does not store your inquiry in a database.",
        },
        {
          title: "When you send an inquiry",
          text: "Your information is shared with the agency only when you choose to send the prepared message in WhatsApp. WhatsApp operates under its own privacy policy.",
        },
        {
          title: "External services",
          text: "Travel photography and fonts may be loaded from external providers, which receive standard connection information. Links to social platforms and maps open external websites.",
        },
        {
          title: "Your choices",
          text: "Only share the information needed for your inquiry. Do not include passport numbers, payment card information or sensitive documents in this form. Contact the agency using its published contact details for privacy questions.",
        },
        {
          title: "Before this template goes live",
          text: "The agency must review and update this policy for its actual data practices, legal requirements and contact details before publication.",
        },
      ],
    },
    footer: {
      quickLinks: "Explore",
      services: "Travel with us",
      contact: "Find us",
      copyright: "All rights reserved.",
      credit: "Thoughtfully planned. Beautifully experienced.",
    },
    form: {
      destination: "Destination",
      departure: "Departing from",
      date: "Travel date",
      travelers: "Travelers",
      service: "Travel service",
      name: "Full name",
      phone: "Phone number",
      email: "Email address",
      message: "Anything else we should know?",
      submit: "Plan my trip",
      disclaimer:
        "A personal travel inquiry — no live flight or hotel availability.",
      success:
        "Your inquiry is ready. Send the prepared message in WhatsApp to contact the agency.",
      invalidContact:
        "Sending is not available in this preview. Add verified agency contact details in agency.config.js to enable inquiries.",
    },
    trust: [
      {
        title: "Thoughtful travel planning",
        text: "Care for the important details",
        icon: "ShieldCheck",
      },
      {
        title: "A personal touch",
        text: "Real people, here to help",
        icon: "HeartHandshake",
      },
      {
        title: "A world of possibilities",
        text: "Destinations near and far",
        icon: "Globe2",
      },
      {
        title: "Made around you",
        text: "Your plans, your preferences",
        icon: "Compass",
      },
    ],
    labels: {
      heroTrust: "Personal journeys. Thoughtful planning. Real care.",
      scrollDown: "A little further. A whole new world.",
      destinationFootnote: "Some places stay with you long after you leave.",
      destinationFootnoteLink: "Find the one that’s yours",
      allDestinations: "View all destinations",
      allServices: "Explore all services",
      inquire: "Enquire about this journey",
      learn: "Discover more",
      home: "Home",
      menu: "Open menu",
      close: "Close menu",
      quotation: "Personal quotation",
      notFound: "Looks like this journey took a detour.",
      returnHome: "Back to home",
      demo: "Sample itinerary",
      scroll: "Back to top",
      packageDetails:
        "Hotel, room type and transport to be confirmed in your quotation.",
      toursTitle: "The world is calling.",
      toursDescription:
        "Explore a collection of destinations and let us tailor a journey around you.",
      visaTitle: "New places. Clearer next steps.",
      visaDescription:
        "Personal assistance with visit visa requirements and applications. Approval is always at the discretion of the relevant authorities.",
      flightsTitle: "Every journey begins with a departure.",
      flightsDescription:
        "Share your route and preferred dates for domestic or international ticketing assistance. Fares and availability are confirmed with your quotation.",
      packagesTitle: "Make room for a meaningful journey.",
      packagesDescription:
        "Explore sample Umrah formats, then request a plan tailored to your needs.",
      serviceTitle: "Care for every part of your journey.",
      serviceDescription:
        "From your first flight to your final check-in, let’s bring the details together.",
      destinationTitle: "So many places. So many possibilities.",
      destinationDescription:
        "Start with a little inspiration. We’ll help you turn it into your own itinerary.",
    },
  },
  journal,
  services,
  destinations,
  packages,
  testimonials,
};
