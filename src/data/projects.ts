export interface Project {
  name: string;
  kind: string;
  stat?: string;
  stack: string[];
  description: string;
  link?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    name: "roam",
    kind: "web app",
    stack: ["next.js", "typescript", "maplibre gl", "zustand"],
    description: "i wanted flying-plane map videos of my trips without paying for them, so i built my own.",
    link: { label: "try it live", href: "https://roam-omega-rust.vercel.app" },
  },
  {
    name: "ivey learn plus",
    kind: "chrome extension",
    stat: "23% of hba",
    stack: ["javascript", "react", "chrome extension apis"],
    description: "one-click study room booking, used by 23% of the hba class.",
    link: {
      label: "chrome web store",
      href: "https://chromewebstore.google.com/detail/ivey-learn-plus/bkohknakegeeefnfgdchfffbcidpmenj",
    },
  },
  {
    name: "game boy++",
    kind: "emulator",
    stack: ["c++", "sfml", "catch2"],
    description: "a cycle-accurate game boy emulator in c++ and sfml.",
  },
  {
    name: "breakout",
    kind: "game",
    stack: ["python", "pygame"],
    description: "a top-down roguelike shooter with procedural levels.",
  },
];
