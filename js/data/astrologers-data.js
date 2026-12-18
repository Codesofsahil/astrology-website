/**
 * ILLUSTRATIVE astrologer profiles for the client demo.
 * These are not real people; names, experience and prices are sample data.
 * Replace with the client's verified practitioner data (ideally via an API).
 */
export const astrologers = [
  {
    id: "devanand-mishra",
    name: "Pt. Devanand Mishra",
    portrait: 1,
    specialisations: ["Vedic Astrology", "Kundli Analysis"],
    languages: ["Hindi", "Sanskrit", "English"],
    experience: 24,
    price: 45,
    availability: "online",
    bio: "Works in the classical Parashari tradition, with a focus on Dasha analysis and Muhurat for family occasions.",
  },
  {
    id: "meera-iyer",
    name: "Meera Iyer",
    portrait: 2,
    specialisations: ["Tarot Reading", "Love & Relationships"],
    languages: ["English", "Tamil", "Hindi"],
    experience: 9,
    price: 30,
    availability: "online",
    bio: "Combines Tarot with Vedic relationship astrology for reflective, compassionate readings on love and personal growth.",
  },
  {
    id: "arvind-joshi",
    name: "Arvind Joshi",
    portrait: 3,
    specialisations: ["Vastu Consultation", "Career & Business"],
    languages: ["Gujarati", "Hindi", "English"],
    experience: 15,
    price: 40,
    availability: "busy",
    bio: "Advises families and small businesses on Vastu for homes, offices and shops, alongside career and business timing.",
  },
  {
    id: "kavya-nair",
    name: "Kavya Nair",
    portrait: 4,
    specialisations: ["Numerology", "Career & Business"],
    languages: ["Malayalam", "English"],
    experience: 7,
    price: 25,
    availability: "online",
    bio: "Specialises in name numerology for businesses and newborns, and life-path readings for career decisions.",
  },
  {
    id: "harish-shastri",
    name: "Acharya Harish Shastri",
    portrait: 5,
    specialisations: ["Marriage & Compatibility", "Vedic Astrology"],
    languages: ["Hindi", "Marathi"],
    experience: 19,
    price: 50,
    availability: "offline",
    bio: "Known for detailed Kundli matching consultations that explain each koota clearly to both families.",
  },
  {
    id: "ananya-kulkarni",
    name: "Ananya Kulkarni",
    portrait: 6,
    specialisations: ["Kundli Analysis", "Family & Personal Guidance"],
    languages: ["Marathi", "Hindi", "English"],
    experience: 12,
    price: 35,
    availability: "online",
    bio: "Focuses on Nakshatra-based readings and practical guidance for family decisions and life transitions.",
  },
  {
    id: "siddharth-rao",
    name: "Siddharth Rao",
    portrait: 7,
    specialisations: ["Career & Business", "Vedic Astrology"],
    languages: ["Telugu", "Kannada", "English"],
    experience: 10,
    price: 30,
    availability: "busy",
    bio: "Brings a structured, analytical approach to career and business astrology for professionals and founders.",
  },
  {
    id: "lakshmi-venkatesh",
    name: "Lakshmi Venkatesh",
    portrait: 8,
    specialisations: ["Family & Personal Guidance", "Love & Relationships"],
    languages: ["Tamil", "Telugu", "English"],
    experience: 28,
    price: 55,
    availability: "offline",
    bio: "A warm, experienced practitioner offering guidance on family harmony, children and relationships.",
  },
];

export const availabilityLabels = {
  online: "Available now",
  busy: "In a session",
  offline: "Offline",
};

/** Experience filter buckets (years). */
export const experienceBuckets = [
  { value: "0-10", label: "Up to 10 years", min: 0, max: 10 },
  { value: "10-20", label: "10 – 20 years", min: 10, max: 20 },
  { value: "20+", label: "20+ years", min: 20, max: Infinity },
];
