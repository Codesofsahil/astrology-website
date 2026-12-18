/**
 * ILLUSTRATIVE horoscope content for the demo.
 * Readings are composed from sample phrase sets so every sign/period shows
 * distinct copy. They are NOT astrological calculations. In production,
 * replace getReading() with a call to the client's horoscope content API.
 */
import { getSign } from "./zodiac-data.js";
import { pick } from "../utils/helpers.js";

export const periods = [
  { id: "today", label: "Today" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
];

const openings = {
  Fire: [
    "Your natural enthusiasm finds a worthy outlet {span}.",
    "A spark of initiative sets the tone {span}, {name}.",
    "Confidence comes easily {span}; channel it with patience.",
  ],
  Earth: [
    "Steady effort quietly pays off {span}.",
    "{span}, grounded choices bring a welcome sense of order.",
    "Practical thinking is your greatest ally {span}, {name}.",
  ],
  Air: [
    "Conversations open unexpected doors {span}.",
    "Your curiosity leads somewhere meaningful {span}, {name}.",
    "Ideas flow freely {span}; write the good ones down.",
  ],
  Water: [
    "Your intuition is especially clear {span}.",
    "{span}, emotional honesty strengthens an important bond.",
    "Quiet reflection brings the clarity you have been seeking {span}, {name}.",
  ],
};

const career = [
  "At work, a careful review of details helps you avoid a small misunderstanding.",
  "Professionally, it is a good moment to share a plan you have been refining.",
  "Collaboration serves you better than competition in your work life.",
  "A delayed matter at work may begin to move forward again.",
  "Focus on finishing what is already in progress before starting something new.",
];

const relationships = [
  "In relationships, listening closely matters more than having the last word.",
  "Someone close to you may appreciate a small, thoughtful gesture.",
  "Family conversations feel warmer when expectations are shared openly.",
  "Single or committed, honesty about your needs brings people closer.",
  "An old friendship may return to your thoughts — reaching out could be welcome.",
];

const wellbeing = [
  "Make room for rest; a calm evening restores your energy.",
  "A short walk or a few minutes of pranayama can steady a busy mind.",
  "Keep spending considered and avoid impulsive purchases.",
  "Gratitude practice helps you notice what is already going well.",
  "Simple, regular routines support your wellbeing more than big resolutions.",
];

const spans = { today: "today", tomorrow: "tomorrow", weekly: "this week", monthly: "this month" };
const colours = ["Saffron", "Ivory", "Deep red", "Turquoise", "Gold", "Emerald", "Sky blue", "Lavender", "Cream", "Maroon"];
const focusAreas = ["Career", "Relationships", "Finance", "Wellbeing", "Family", "Learning", "Travel", "Creativity"];
const moods = ["Reflective", "Optimistic", "Focused", "Calm", "Energetic", "Grateful", "Curious"];

const capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Build a sample reading for a sign + period.
 * Seeded by today's date so copy changes day to day yet stays stable on reload.
 */
export function getReading(signId, periodId, date = new Date()) {
  const sign = getSign(signId);
  const day = date.toISOString().slice(0, 10);
  const seed = `${signId}|${periodId}|${day}`;
  const span = spans[periodId] ?? "today";

  const opening = pick(openings[sign.element], `${seed}|o`)
    .replace("{span}", span)
    .replace("{name}", sign.name);

  const text = [capitalise(opening), pick(career, `${seed}|c`), pick(relationships, `${seed}|r`), pick(wellbeing, `${seed}|w`)].join(" ");

  const firstFocus = pick(focusAreas, `${seed}|f1`);
  const secondFocus = pick(focusAreas.filter((f) => f !== firstFocus), `${seed}|f2`);

  return {
    sign,
    text,
    focus: [firstFocus, secondFocus],
    colour: pick(colours, `${seed}|col`),
    mood: pick(moods, `${seed}|m`),
  };
}
