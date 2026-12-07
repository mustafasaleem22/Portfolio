import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  // Computed synchronously on first render so the dot element either
  // exists from the very start or never renders at all — no gap where
  // the ref is read before the element has mounted.
  const [isTouch] = useState(
    () => window.matchMedia("(pointer: coarse)").matches
  );
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (isTouch) return;

    const dot = dotRef.current;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let curX = x;
    let curY = y;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
    };

    const onEnter = (e) => {
      if (e.target.closest("a, button")) setHovering(true);
    };
    const onLeave = (e) => {
      if (e.target.closest("a, button")) setHovering(false);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    let raf;
    const tick = () => {
      curX += (x - curX) * 0.18;
      curY += (y - curY) * 0.18;
      if (dot) dot.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 mix-blend-difference transition-[width,height] duration-200 ease-out ${
        hovering ? "h-10 w-10 bg-white/10" : "h-3 w-3 bg-white"
      }`}
    />
  );
}
