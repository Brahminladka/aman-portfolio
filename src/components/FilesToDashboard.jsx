import React, { useEffect, useRef } from "react";

const docs = [["CSV", 112, 120, -12], ["PDF", 146, 188, 9], ["JSON", 108, 266, -7], ["HTML", 158, 318, 14]];
const heights = [34, 52, 40, 68, 56, 76, 62];
const curve = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };

export default function FilesToDashboard() {
  const ref = useRef(null);

  // Moves the drawn shapes directly, so React doesn't re-render on every frame.
  useEffect(() => {
    const all = (name) => [...ref.current.querySelectorAll(`[data-m="${name}"]`)];
    const files = all("doc"), tokens = all("token"), rows = all("row"), bars = all("bar");
    const draw = (now) => {
      files.forEach((g, i) => {
        const [, x, y, rot] = docs[i], ph = i * 1.4;
        g.setAttribute("transform", `translate(${x} ${y + Math.sin(now * 1.15 + ph) * 4.5}) rotate(${rot + Math.cos(now * .9 + ph) * 2.2})`);
      });
      tokens.forEach((r, i) => {
        const p = (now * .36 + i / 6) % 1;
        r.setAttribute("transform", `translate(${curve(204, 240, 248, 286, p)} ${curve(212 + Math.sin(i) * 20, 212, 196, 178 + (i % 3) * 28, p)})`);
        r.setAttribute("opacity", Math.sin(p * Math.PI));
      });
      rows.forEach((g, i) => g.setAttribute("opacity", Math.floor(now * .9) % 5 === i ? 1 : .78));
      bars.forEach((b, i) => {
        const h = heights[i] + Math.sin(now * 1.6 + i * .85) * 9;
        b.setAttribute("y", 290 - h); b.setAttribute("height", h);
      });
    };
    draw(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let id, start;
    const tick = (ms) => { start ??= ms; draw((ms - start) / 1000); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg ref={ref} className="scene" viewBox="9 -35 580 500">
      {docs.map(([name, x, y, rot]) => (
        <g key={name} data-m="doc" transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x="-41" y="-26" width="92" height="64" rx="8" fill="#0b0b0b" fillOpacity=".14" />
          <rect x="-46" y="-32" width="92" height="64" rx="8" fill="#fff" stroke="#0b0b0b" strokeWidth="1.8" />
          <rect x="-36" y="-23" width="42" height="18" rx="3" fill="#0b0b0b" />
          <text className="s-tag" x="-15" y="-10" textAnchor="middle">{name}</text>
          {[[62, .28], [46, .18], [54, .14]].map(([w, o], i) => <rect key={w} x="-34" y={2 + i * 9} width={w} height="4" rx="2" fill="#0b0b0b" fillOpacity={o} />)}
        </g>
      ))}
      <path d="M210 212C242 212 246 196 276 196" fill="none" stroke="#0b0b0b" strokeWidth="1.3" strokeDasharray="3 4" strokeOpacity=".3" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} data-m="token" x="-8" y="-4" width="16" height="8" rx="2" fill="#0b0b0b" />)}
      <g transform="translate(282 54)">
        <rect x="6" y="8" width="262" height="306" rx="12" fill="#0b0b0b" fillOpacity=".12" />
        <rect width="262" height="306" rx="12" fill="#0b0b0b" />
        {[18, 30, 42].map((x, i) => <circle key={x} cx={x} cy="18" r="3" fill={i ? "#fff" : "#b8f5d0"} fillOpacity={i ? .25 : 1} />)}
        <rect x="180" y="14" width="64" height="8" rx="4" fill="#b8f5d0" fillOpacity=".25" />
        <path d="M0 36H262M18 214H244" stroke="#fff" strokeOpacity=".1" />
        {[0, 1, 2, 3, 4].map((r) => {
          const y = 52 + r * 30, hi = r % 2 === 1;
          return (
            <g key={r} data-m="row" opacity=".78">
              <rect x="16" y={y} width="230" height="22" rx="5" fill="#fff" fillOpacity={hi ? .1 : .04} />
              <rect x="24" y={y + 8} width="58" height="6" rx="3" fill="#fff" fillOpacity=".72" />
              <rect x="96" y={y + 8} width="42" height="6" rx="3" fill="#fff" fillOpacity=".3" />
              <rect x="190" y={y + 6} width="46" height="10" rx="5" fill={hi ? "#b8f5d0" : "#fff"} fillOpacity={hi ? 1 : .24} />
            </g>
          );
        })}
        {heights.map((h, i) => <rect key={i} data-m="bar" x={22 + i * 32} y={290 - h} width="20" height={h} rx="3" fill={i === 5 ? "#b8f5d0" : "#fff"} fillOpacity={i === 5 ? 1 : .32} />)}
      </g>
      <text className="mess-label" x="52" y="408">Raw files</text>
      <text className="mess-label" x="544" y="408" textAnchor="end">Decisions</text>
    </svg>
  );
}
