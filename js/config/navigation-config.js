/**
 * Site navigation. `page` matches <body data-page="…"> for the active state.
 * Hrefs are relative to the site root and resolved at runtime, so the
 * navbar works from any folder depth.
 */
export const primaryNav = [
  { label: "Home", href: "index.html", page: "home" },
  { label: "About", href: "about.html", page: "about" },
  {
    label: "Services",
    href: "services.html",
    page: "services",
    children: [
      { label: "Love & Relationships", href: "services.html#love-relationships", icon: "heart", set: "interface" },
      { label: "Marriage & Compatibility", href: "services.html#marriage-compatibility", icon: "rings", set: "astrology" },
      { label: "Career & Business", href: "services.html#career-business", icon: "briefcase", set: "interface" },
      { label: "Kundli Analysis", href: "services.html#kundli-analysis", icon: "kundli", set: "astrology" },
      { label: "Numerology", href: "services.html#numerology", icon: "numbers", set: "astrology" },
      { label: "Tarot Reading", href: "services.html#tarot-reading", icon: "cards", set: "astrology" },
      { label: "Vastu Consultation", href: "services.html#vastu-consultation", icon: "vastu", set: "astrology" },
      { label: "Family & Personal Guidance", href: "services.html#family-guidance", icon: "family", set: "astrology" },
    ],
  },
  { label: "Consult Astrologer", href: "astrologers.html", page: "astrologers" },
  {
    label: "Kundli",
    href: "kundli.html",
    page: "kundli",
    children: [
      { label: "Free Kundli", href: "kundli.html#free-kundli", icon: "kundli", set: "astrology" },
      { label: "Kundli Matching", href: "kundli.html#compatibility", icon: "rings", set: "astrology" },
      { label: "Today's Panchang", href: "index.html#panchang", icon: "sun", set: "interface" },
    ],
  },
  {
    label: "Horoscope",
    href: "horoscope.html",
    page: "horoscope",
    children: [
      { label: "Daily Horoscope", href: "horoscope.html?period=today", icon: "sun", set: "interface" },
      { label: "Weekly Horoscope", href: "horoscope.html?period=weekly", icon: "calendar", set: "interface" },
      { label: "Monthly Horoscope", href: "horoscope.html?period=monthly", icon: "moon", set: "interface" },
    ],
  },
  { label: "Contact", href: "contact.html", page: "contact" },
];

export const footerNav = {
  explore: [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Consult Astrologer", href: "astrologers.html" },
    { label: "Contact", href: "contact.html" },
  ],
  services: [
    { label: "Love & Relationships", href: "services.html#love-relationships" },
    { label: "Career & Business", href: "services.html#career-business" },
    { label: "Kundli Analysis", href: "services.html#kundli-analysis" },
    { label: "Vastu Consultation", href: "services.html#vastu-consultation" },
    { label: "All Services", href: "services.html" },
  ],
  tools: [
    { label: "Free Kundli", href: "kundli.html#free-kundli" },
    { label: "Kundli Matching", href: "kundli.html#compatibility" },
    { label: "Daily Horoscope", href: "horoscope.html" },
    { label: "Panchang", href: "index.html#panchang" },
  ],
};
