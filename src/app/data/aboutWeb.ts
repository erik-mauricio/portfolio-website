// Content and layout for the sticker "About me" hero.
//
// Stickers: drop transparent PNGs into /public/images/stickers/ using the
// file names below. Until a PNG exists, the sticker falls back to its emoji.

export type Sparkle = "yellow" | "green" | "red";

export type WebItem = {
  id: string;
  label: string;
  emoji: string;
  image: string;
  alt: string;
  /** Center of the sticker, as percentages of the sticker box. */
  x: number;
  y: number;
  /** Sticker rotation in degrees. */
  tilt: number;
  sparkle: Sparkle;
  blurb: string;
};

export const meItem = {
  id: "me",
  label: "Me",
  x: 50,
  y: 52.5,
  blurb:
    "That's me! A CS junior at Cornell who likes building things at the intersection of AI, NLP and full-stack engineering. Click the stickers to learn more.",
};

export const webItems: WebItem[] = [
  {
    id: "bat",
    label: "Night owl",
    emoji: "🦇",
    image: "/images/stickers/bat.png",
    alt: "Bat sticker",
    x: 31,
    y: 19,
    tilt: -8,
    sparkle: "yellow",
    // TODO confirm: guessed meaning
    blurb:
      "My best ideas (and most of my commits) show up long after midnight.",
  },
  {
    id: "laptop",
    label: "Builder",
    emoji: "💻",
    image: "/images/stickers/laptop.png",
    alt: "Laptop sticker",
    x: 69,
    y: 19,
    tilt: 6,
    sparkle: "green",
    blurb:
      "I love building things: backend systems, retrieval pipelines, and LLM-powered products, from the database all the way to the UI.",
  },
  {
    id: "f1",
    label: "Formula 1",
    emoji: "🏎️",
    image: "/images/stickers/f1.png",
    alt: "Race car sticker",
    x: 17,
    y: 52.5,
    tilt: -4,
    sparkle: "yellow",
    // TODO confirm: guessed meaning
    blurb:
      "Race weekends are non-negotiable, and I'm always chasing a faster lap in my own code.",
  },
  {
    id: "mexico",
    label: "Mexican roots",
    emoji: "🇲🇽",
    image: "/images/stickers/mexico.png",
    alt: "Mexican flag sticker",
    x: 83,
    y: 52.5,
    tilt: 4,
    sparkle: "green",
    blurb:
      "Proudly Mexican. My family and culture shape how I work, and I love building tools that make tech more accessible to my community.",
  },
  {
    id: "monkey",
    label: "Playful",
    emoji: "🐒",
    image: "/images/stickers/monkey.png",
    alt: "Monkey sticker",
    x: 34,
    y: 80,
    tilt: -6,
    sparkle: "green",
    // TODO confirm: guessed meaning
    blurb:
      "A little bit of monkey business. I don't take myself too seriously, and I'm always curious enough to climb into something new.",
  },
  {
    id: "soccer",
    label: "Soccer", // the hand font has no accented glyphs
    emoji: "⚽",
    image: "/images/stickers/soccer.png",
    alt: "Soccer ball sticker",
    x: 66,
    y: 80,
    tilt: 8,
    sparkle: "yellow",
    blurb:
      "Fútbol is life. You'll find me watching FC Barcelona every weekend, and playing whenever I can.",
  },
];
