import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { Filters } from "./components/Decor";
import { TURN_MS, Turner } from "./components/Turner";
import { pageNumber, pages } from "./data/pages";
import { clamp, prefersReducedMotion } from "./lib/motion";
import { CoverPage } from "./pages/CoverPage";
import { PostcardPage } from "./pages/PostcardPage";
import { RecordPage } from "./pages/RecordPage";

const LAST = pages.length - 1;
const SWIPE_PX = 60;
const WHEEL_PX = 60;
const WHEEL_IDLE_MS = 250;

const pageFromHash = () =>
  Math.max(
    0,
    pages.findIndex((p) => `#${p.id}` === location.hash),
  );

interface Nav {
  page: number;
  from: number;
}

const navigate = (nav: Nav, target: number): Nav => {
  const page = clamp(target, 0, LAST);
  if (page === nav.page) return nav;
  return { page, from: prefersReducedMotion() ? page : nav.page };
};

const canScroll = (target: EventTarget | null, dy: number) => {
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.tagName === "TEXTAREA") return true;
    const { overflowY } = getComputedStyle(el);
    if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
  }
  return false;
};

export default function App() {
  const [nav, setNav] = useState<Nav>(() => ({ page: pageFromHash(), from: pageFromHash() }));
  const { page, from } = nav;
  const sheets = useRef<(HTMLElement | null)[]>([]);

  const go = useCallback((i: number) => setNav((n) => navigate(n, i)), []);
  const step = useCallback((d: number) => setNav((n) => navigate(n, n.page + d)), []);
  const settle = useCallback(() => setNav((n) => ({ ...n, from: n.page })), []);

  useEffect(() => {
    const hash = page ? `#${pages[page].id}` : "";
    if (location.hash === hash) return;
    const url = hash || location.pathname + location.search;
    if (page === from) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }, [page, from]);

  useEffect(() => {
    let wheel = 0;
    let lastWheel = 0;
    let lastTurn = 0;
    let sx = 0;
    let sy = 0;
    let swiping = false;
    const turn = (d: number) => {
      const now = performance.now();
      if (now - lastTurn < TURN_MS) return;
      lastTurn = now;
      step(d);
    };
    const onPop = () => go(pageFromHash());
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest("textarea, input")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") turn(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") turn(-1);
    };
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (canScroll(e.target, d)) return;
      const now = performance.now();
      if (now - lastWheel > WHEEL_IDLE_MS) wheel = 0;
      lastWheel = now;
      wheel += d;
      if (Math.abs(wheel) > WHEEL_PX) {
        turn(Math.sign(wheel));
        wheel = 0;
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      sx = t.clientX;
      sy = t.clientY;
      swiping = e.touches.length === 1 && !(e.target as Element).closest("[data-drag], textarea");
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!swiping) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    addEventListener("popstate", onPop, { signal });
    addEventListener("keydown", onKey, { signal });
    addEventListener("wheel", onWheel, { signal, passive: true });
    addEventListener("touchstart", onTouchStart, { signal, passive: true });
    addEventListener("touchend", onTouchEnd, { signal });
    return () => listeners.abort();
  }, [go, step]);

  const spreads = useMemo(
    () => [<CoverPage key="cover" go={go} />, <RecordPage key="record" />, <PostcardPage key="postcard" />],
    [go],
  );
  const linkTo = (i: number) => (e: MouseEvent) => {
    e.preventDefault();
    go(i);
  };

  return (
    <>
      <Filters />
      <div className="mag">
        {pages.map((p, i) => (
          <section
            key={p.id}
            ref={(el) => {
              sheets.current[i] = el;
            }}
            className={`sheet${i === page ? " current" : ""}`}
            aria-label={p.title}
            inert={i !== page}
          >
            {spreads[i]}
          </section>
        ))}
      </div>
      {from !== page && <Turner key={`${from}-${page}`} from={from} to={page} sheets={sheets} onDone={settle} />}

      <nav className="edge-r" aria-label="pages">
        {pages.map((p, i) => (
          <span key={p.id}>
            {i > 0 && " — "}
            <a href={`#${p.id}`} aria-current={i === page ? "page" : undefined} onClick={linkTo(i)}>
              {p.title}
            </a>
          </span>
        ))}
      </nav>
      {page > 0 && (
        <button
          type="button"
          className="corner prev"
          onClick={() => step(-1)}
          aria-label={`back to ${pages[page - 1].title}`}
        >
          <span className="curl" />
          <span className="lbl">← {pageNumber(page - 1)}</span>
        </button>
      )}
      {page < LAST && (
        <button
          type="button"
          className="corner next"
          onClick={() => step(1)}
          aria-label={`turn to ${pages[page + 1].title}`}
        >
          <span className="curl" />
          <span className="lbl">
            {pageNumber(page + 1)} {pages[page + 1].title} →
          </span>
        </button>
      )}
      <div className="noise" />
    </>
  );
}
