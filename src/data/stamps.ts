import type { CSSProperties } from "react";
import roamShot from "../assets/roam.jpg";
import type { Placement } from "../lib/place";
import { projects, type Project } from "./projects";

type Fill = "black" | "blue" | "dots" | "pink";

export interface ClipRow {
  term: string;
  value: string;
  highlight?: boolean;
  href?: string;
}

export interface StampData extends Placement {
  id: string;
  num: string;
  title: string;
  caption: string;
  fill: Fill;
  big?: boolean;
  tape?: CSSProperties;
  clip: { image?: { src: string; alt: string }; description: string; rows: ClipRow[] };
}

const [roam, ivey, gameboy, breakout] = projects;

const typeRow = (p: Project): ClipRow => ({ term: "type", value: p.kind });
const stackRow = (p: Project): ClipRow => ({ term: "stack", value: p.stack.join(", ") });
const linkRow = (p: Project, term: string, highlight?: boolean): ClipRow => ({
  term,
  value: p.link!.label,
  href: p.link!.href,
  highlight,
});

export const stamps: StampData[] = [
  {
    id: "roam",
    num: "01",
    title: roam.name,
    fill: "pink",
    caption: `${roam.kind} · next.js · maplibre`,
    x: "50%",
    y: "9%",
    r: 4,
    mx: "46%",
    my: "0%",
    clip: {
      image: {
        src: roamShot,
        alt: "roam's editor: a trip itinerary beside a globe with a flight from boston to dublin",
      },
      description: roam.description,
      rows: [typeRow(roam), stackRow(roam), linkRow(roam, "try it", true)],
    },
  },
  {
    id: "ivey",
    num: "02",
    title: ivey.name,
    fill: "black",
    big: true,
    caption: `${ivey.kind} · javascript`,
    x: "6%",
    y: "30%",
    r: -3,
    mx: "0%",
    my: "25%",
    tape: { right: -26, top: -10, rotate: "28deg" },
    clip: {
      description: ivey.description,
      rows: [
        typeRow(ivey),
        { term: "used by", value: ivey.stat!, highlight: true },
        stackRow(ivey),
        linkRow(ivey, "get it"),
      ],
    },
  },
  {
    id: "gameboy",
    num: "03",
    title: gameboy.name,
    fill: "blue",
    caption: `${gameboy.kind} · c++ · sfml`,
    x: "54%",
    y: "52%",
    r: 5,
    mx: "40%",
    my: "51%",
    clip: {
      description: gameboy.description,
      rows: [typeRow(gameboy), stackRow(gameboy)],
    },
  },
  {
    id: "breakout",
    num: "04",
    title: breakout.name,
    fill: "dots",
    big: true,
    caption: `${breakout.kind} · python · pygame`,
    x: "12%",
    y: "74%",
    r: 2,
    mx: "2%",
    my: "76%",
    clip: {
      description: breakout.description,
      rows: [typeRow(breakout), stackRow(breakout)],
    },
  },
];

export const barColors: Record<Fill, [bar: string, ink: string]> = {
  black: ["var(--ink)", "var(--white)"],
  blue: ["var(--blue)", "#fff8f0"],
  pink: ["var(--pink)", "var(--ink)"],
  dots: ["var(--pink)", "var(--ink)"],
};
