/**
 * The twelve rashis. Dates are the commonly used tropical ranges; Vedic
 * (sidereal) dates differ — noted in the UI.
 */
export const zodiacSigns = [
  { id: "aries", name: "Aries", hindi: "मेष", dates: "Mar 21 – Apr 19", element: "Fire", ruler: "Mars", trait: "Bold, driven and quick to begin." },
  { id: "taurus", name: "Taurus", hindi: "वृषभ", dates: "Apr 20 – May 20", element: "Earth", ruler: "Venus", trait: "Steady, loyal and grounded." },
  { id: "gemini", name: "Gemini", hindi: "मिथुन", dates: "May 21 – Jun 20", element: "Air", ruler: "Mercury", trait: "Curious, expressive and adaptable." },
  { id: "cancer", name: "Cancer", hindi: "कर्क", dates: "Jun 21 – Jul 22", element: "Water", ruler: "Moon", trait: "Nurturing, intuitive and protective." },
  { id: "leo", name: "Leo", hindi: "सिंह", dates: "Jul 23 – Aug 22", element: "Fire", ruler: "Sun", trait: "Warm, generous and confident." },
  { id: "virgo", name: "Virgo", hindi: "कन्या", dates: "Aug 23 – Sep 22", element: "Earth", ruler: "Mercury", trait: "Thoughtful, precise and helpful." },
  { id: "libra", name: "Libra", hindi: "तुला", dates: "Sep 23 – Oct 22", element: "Air", ruler: "Venus", trait: "Graceful, fair and diplomatic." },
  { id: "scorpio", name: "Scorpio", hindi: "वृश्चिक", dates: "Oct 23 – Nov 21", element: "Water", ruler: "Mars", trait: "Intense, perceptive and devoted." },
  { id: "sagittarius", name: "Sagittarius", hindi: "धनु", dates: "Nov 22 – Dec 21", element: "Fire", ruler: "Jupiter", trait: "Optimistic, wise and free-spirited." },
  { id: "capricorn", name: "Capricorn", hindi: "मकर", dates: "Dec 22 – Jan 19", element: "Earth", ruler: "Saturn", trait: "Disciplined, patient and ambitious." },
  { id: "aquarius", name: "Aquarius", hindi: "कुंभ", dates: "Jan 20 – Feb 18", element: "Air", ruler: "Saturn", trait: "Inventive, humane and independent." },
  { id: "pisces", name: "Pisces", hindi: "मीन", dates: "Feb 19 – Mar 20", element: "Water", ruler: "Jupiter", trait: "Compassionate, artistic and dreamy." },
];

export const getSign = (id) => zodiacSigns.find((sign) => sign.id === id);
