import { pad } from "../lib/format";

export const pages = [
  { id: "cover", title: "cover", dek: "you're here! poke around before you turn the page." },
  { id: "record", title: "about", dek: "where i've worked, what i've built, and a few things i made for fun." },
  { id: "postcard", title: "contact", dek: "want to chat? drop me a note, i'd love to hear from you." },
];

export const pageNumber = (i: number) => `p.${pad(i + 1)}`;
