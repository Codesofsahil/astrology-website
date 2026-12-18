/**
 * SAMPLE Panchang values for layout demonstration only.
 * These are NOT today's actual Panchang. Integrate a Panchang API (with the
 * user's location) before showing real values.
 */
export const samplePanchang = {
  label: "Sample Panchang",
  location: "Sample location: New Delhi",
  weekday: "Somvar",
  weekdayEnglish: "Monday",
  items: [
    { key: "tithi", label: "Tithi", hindi: "तिथि", value: "Shukla Navami", note: "Sample value" },
    { key: "nakshatra", label: "Nakshatra", hindi: "नक्षत्र", value: "Pushya", note: "Sample value" },
    { key: "yoga", label: "Yoga", hindi: "योग", value: "Siddhi", note: "Sample value" },
    { key: "karana", label: "Karana", hindi: "करण", value: "Balava", note: "Sample value" },
    { key: "sunrise", label: "Sunrise", hindi: "सूर्योदय", value: "06:52 AM", note: "Sample time" },
    { key: "sunset", label: "Sunset", hindi: "सूर्यास्त", value: "05:41 PM", note: "Sample time" },
    { key: "rahu", label: "Rahu Kaal", hindi: "राहु काल", value: "08:13 – 09:34 AM", note: "Generally avoided", tone: "warn" },
    { key: "muhurat", label: "Shubh Muhurat", hindi: "शुभ मुहूर्त", value: "11:54 AM – 12:36 PM", note: "Abhijit (sample)", tone: "good" },
  ],
};
