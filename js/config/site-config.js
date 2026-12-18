/**
 * Brand configuration — edit this file to rebrand the site.
 * Every brand-specific string shown in the navbar, footer and CTAs is read
 * from here. Values below are a TEMPORARY placeholder identity.
 */
export const siteConfig = Object.freeze({
  brand: {
    name: "Jyotirmaya",
    tagline: "Vedic Astrology",
    sanskritName: "ज्योतिर्मय",
    description:
      "Personalised Vedic astrology guidance — Kundli insights, horoscopes, compatibility and consultations with experienced practitioners, thoughtfully brought online.",
  },

  // Paths are relative to the site root.
  logos: {
    mark: "assets/logos/logo-mark.svg",
    primary: "assets/logos/logo-primary.svg",
    dark: "assets/logos/logo-dark.svg",
    favicon: "assets/logos/favicon.svg",
  },

  announcement: {
    text: "Discover the wisdom of Vedic astrology and find clarity in your journey.",
    linkLabel: "Get your free Kundli",
    href: "kundli.html",
  },

  // Placeholder contact details — replace with the client's real details.
  contact: {
    email: "namaste@jyotirmaya.example",
    phoneDisplay: "+91 00000 00000",
    phoneHref: "+910000000000",
    address: "Studio address placeholder, City, State, India",
    hours: "Mon – Sat · 9:00 AM – 8:00 PM IST",
  },

  // Placeholder profile URLs — replace with the client's real handles.
  social: [
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
    { label: "YouTube", icon: "youtube", url: "https://www.youtube.com/" },
    { label: "Facebook", icon: "facebook", url: "https://www.facebook.com/" },
    { label: "X", icon: "x-social", url: "https://x.com/" },
  ],

  cta: {
    book: { label: "Book Consultation", href: "astrologers.html" },
    login: { label: "Login" },
  },

  legal: {
    privacy: "privacy.html",
    terms: "terms.html",
  },
});
