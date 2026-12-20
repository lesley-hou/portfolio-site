import { useSyncExternalStore } from "react";

const timeZone = "America/New_York";
const timeFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});
const dateFmt = new Intl.DateTimeFormat("en-GB", { timeZone, day: "2-digit", month: "short", year: "numeric" });
const yearFmt = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric" });

let now = timeFmt.format(new Date());
let timer = 0;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  if (!timer) {
    now = timeFmt.format(new Date());
    timer = setInterval(() => {
      now = timeFmt.format(new Date());
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      clearInterval(timer);
      timer = 0;
    }
  };
};

export const useLocalTime = () => useSyncExternalStore(subscribe, () => now);

export const faxDate = () => dateFmt.format(new Date()).toLowerCase();

export const year = () => yearFmt.format(new Date());
