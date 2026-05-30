import { MemoryItem } from './types';

export const WELCOME_POINTS = [
  "💖 Tum meri life ki sabse pyaari cheez ho.",
  "💖 Tumhari smile mera favourite view hai.",
  "💖 Tum gussa bhi hoti ho toh cute lagti ho.",
  "💖 Tumhare bina sab kuch adhoora lagta hai.",
  "💖 Love You Loy Bacha ❤️"
];

export const MAIN_MESSAGE_PARAGRAPHS = [
  "Bacha ❤️",
  "Mujhe pata hai ki kabhi kabhi main tumhe hurt kar deta hu.",
  "Mujhe pata hai ki main perfect nahi hu.",
  "Par ek baat sach hai...",
  "Maine jitna pyaar tumse kiya hai, utna kabhi kisi se nahi kiya.",
  "Tum meri first bhi ho aur last bhi.",
  "Tum meri habit nahi, meri happiness ho.",
  "Tum meri choice nahi, mera sukoon ho.",
  "Jab tum naraz hoti ho na, sach me sab kuch ajeeb lagta hai.",
  "Mujhe tumhari hasi pasand hai, tumhari baatein pasand hai, tumhara care karna pasand hai, aur sabse zyada...",
  "TUM pasand ho ❤️",
  "You are the best Bacha.",
  "Love You Loy Bacha ❤️",
  "Aur chahe kitni bhi fights ho, main har baar tumhe hi choose kurunga."
];

export const CUTE_CAPTIONS = [
  "❤️ Meri Favourite Smile",
  "❤️ Hamari Cute Memory",
  "❤️ Meri Bacha",
  "❤️ The Best Part Of My Life",
  "❤️ Mere Dil Ka Sukoon",
  "❤️ Love You Loy Bacha",
  "❤️ Hamari sabse pyaari memory",
  "❤️ Yeh smile meri weakness hai",
  "❤️ Is moment ko kabhi nahi bhoolunga",
  "❤️ Meri favourite insaan",
  "❤️ Meri duniya"
];

// Default 12 memories referencing /images/1.jpeg to /images/12.jpeg (public folder)
export const DEFAULT_MEMORIES: MemoryItem[] = Array.from({ length: 12 }, (_, i) => {
  const id = i + 1;
  return {
    id,
    url: `/images/${id}.jpeg`,
    caption: CUTE_CAPTIONS[i % CUTE_CAPTIONS.length]
  };
});

// Romantic SVG fallback data in case the physical image fails to load
export const ROMANTIC_ILLUSTRATIONS: Record<number, { title: string; color: string; svg: string }> = {
  1: {
    title: "Beautiful Together",
    color: "from-pink-300 via-purple-300 to-indigo-300",
    svg: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>`
  },
  2: {
    title: "Hold My Hand",
    color: "from-peach-200 via-rose-300 to-pink-300",
    svg: `<path d="M12 2a5 5 0 0 0-5 5v3H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-3V7a5 5 0 0 0-5-5zm-3 5a3 3 0 0 1 6 0v3H9V7zm3 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="currentColor"/>`
  },
  3: {
    title: "Under The Stars",
    color: "from-blue-900 via-indigo-950 to-purple-900",
    svg: `<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="currentColor"/>`
  },
  4: {
    title: "Sweet Letters",
    color: "from-rose-300 via-lavender-300 to-amber-100",
    svg: `<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>`
  },
  5: {
    title: "Teddy Tight Hugs",
    color: "from-orange-200 via-pink-200 to-violet-300",
    svg: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>`
  },
  6: {
    title: "Our Pure Love",
    color: "from-emerald-200 via-teal-300 to-indigo-300",
    svg: `<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/>`
  },
  7: {
    title: "Happy Moments",
    color: "from-yellow-100 via-pink-200 to-red-200",
    svg: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>`
  },
  8: {
    title: "Our Bright Future",
    color: "from-sky-300 via-blue-200 to-indigo-400",
    svg: `<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="currentColor"/>`
  },
  9: {
    title: "Care & Warmth",
    color: "from-fuchsia-300 via-rose-300 to-violet-300",
    svg: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>`
  },
  10: {
    title: "Special Treats",
    color: "from-amber-200 via-rose-200 to-red-300",
    svg: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.25z" fill="currentColor"/>`
  },
  11: {
    title: "Eternal Promises",
    color: "from-violet-300 via-fuchsia-300 to-purple-400",
    svg: `<path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/>`
  },
  12: {
    title: "Love & Joy Flow",
    color: "from-rose-400 via-pink-300 to-amber-200",
    svg: `<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>`
  }
};
