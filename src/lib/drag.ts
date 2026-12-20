import { useEffect, useRef, type RefObject } from "react";

let topZ = 40;
export const raise = () => ++topZ;

export function useDrag(ref: RefObject<HTMLElement | null>, onDragStart?: () => void) {
  const dragged = useRef(false);
  const onStart = useRef(onDragStart);
  useEffect(() => {
    onStart.current = onDragStart;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let pointer: number | null = null;
    let sx = 0;
    let sy = 0;
    let ox = 0;
    let oy = 0;
    let moved = false;

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || (e.target as Element).closest("[data-nodrag], a, textarea")) return;
      pointer = e.pointerId;
      sx = e.clientX;
      sy = e.clientY;
      moved = false;
      [ox, oy] = (el.style.translate || "0px 0px").split(" ").map((v) => parseFloat(v) || 0);
      el.style.zIndex = String(raise());
      el.setPointerCapture(pointer);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) {
        moved = true;
        el.classList.add("is-dragging");
        onStart.current?.();
      }
      el.style.translate = `${ox + dx}px ${oy + dy}px`;
    };
    const end = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      el.classList.remove("is-dragging");
      if (moved) {
        dragged.current = true;
        setTimeout(() => (dragged.current = false));
      }
    };
    const listeners = new AbortController();
    const { signal } = listeners;
    el.addEventListener("pointerdown", down, { signal });
    el.addEventListener("pointermove", move, { signal });
    el.addEventListener("pointerup", end, { signal });
    el.addEventListener("pointercancel", end, { signal });
    return () => listeners.abort();
  }, [ref]);

  return () => dragged.current;
}
