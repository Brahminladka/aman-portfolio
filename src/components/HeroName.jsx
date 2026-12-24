import React, { useEffect, useRef } from "react";

// The large name shrinks as the page scrolls and slips behind the sticky header,
// where the small name then takes over ("name-docked").
export default function HeroName() {
  const ref = useRef(null);
  useEffect(() => {
    const big = ref.current, small = document.querySelector(".bar .name"), bar = small.parentElement, root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const middle = (el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; };
    const goal = () => bar.getBoundingClientRect().bottom - 14;
    const update = () => {
      const travel = middle(big) + window.scrollY - goal();
      const p = Math.min(1, Math.max(0, window.scrollY / travel));
      const end = parseFloat(getComputedStyle(small).fontSize) / parseFloat(getComputedStyle(big).fontSize);
      big.style.transform = still.matches ? "" : `scale(${1 - (1 - end) * p})`;
      root.classList.toggle("name-docked", p === 1);
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); root.classList.remove("name-docked"); };
  }, []);
  return <h1 ref={ref} className="hero-name">Aman Tiwari</h1>;
}
