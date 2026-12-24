import React from "react";

// Both scenes play once with CSS, then stay on the finished picture.
const at = (d) => ({ animationDelay: `${d.toFixed(2)}s` });

const months = [62, 88, 76, 112, 98, 134, 150], regions = [158, 121, 96, 64];

export const DashboardBuild = () => (
  <svg className="scene" viewBox="0 0 570 500">
    <g className="s-in" style={at(.1)}><rect className="s-box" x="40" y="50" width="490" height="164" rx="8" /><text className="s-light" x="62" y="80">Trend over time</text><path d="M62 190H508M62 150H508M62 110H508" stroke="#2b2f2d" /></g>
    <g className="s-in" style={at(.25)}><rect className="s-box" x="40" y="230" width="250" height="200" rx="8" /><text className="s-light" x="62" y="258">By month</text></g>
    <g className="s-in" style={at(.4)}><rect className="s-box" x="312" y="230" width="218" height="200" rx="8" /><text className="s-light" x="334" y="258">By region</text>
      {regions.map((w, i) => <rect key={w} x="334" y={284 + i * 34} width="172" height="12" rx="2" fill="#2b2f2d" />)}</g>
    <path className="s-draw" pathLength="1" style={at(.9)} d="M62 182L118 168L174 174L230 146L286 152L342 128L398 134L454 108L508 98" />
    <circle className="s-in" style={at(2.4)} cx="508" cy="98" r="6" fill="#fff" />
    {months.map((h, i) => <rect key={h} className="s-up" style={at(.7 + i * .09)} x={62 + i * 30} y={410 - h * .9} width="18" height={h * .9} rx="2" fill={i === 6 ? "#fff" : "#b8f5d0"} />)}
    {regions.map((w, i) => <rect key={w} className="s-right" style={at(1.5 + i * .12)} x="334" y={284 + i * 34} width={w} height="12" rx="2" fill="#b8f5d0" />)}
  </svg>
);

const wires = [
  ["M136 125C186 125 171 250 206 250", .5], ["M136 250H206", .5], ["M136 375C186 375 171 250 206 250", .5],
  ["M298 250H332", 1.5], ["M422 250C454 250 424 165 452 165", 2.3], ["M422 250C454 250 424 335 452 335", 2.3],
];
const nodes = [
  [26, 100, 110, "Websites", .1], [26, 225, 110, "Excel files", .2], [26, 350, 110, "CRM", .3],
  [206, 225, 92, "Clean", 1.3], [332, 225, 90, "AI check", 2.1], [452, 140, 104, "Report", 3.1, true], [452, 310, 104, "Dashboard", 3.1, true],
];

export const AutomationFlow = () => (
  <svg className="scene" viewBox="6 0 570 500">
    {wires.map(([d, t]) => <g key={d}><path className="s-wire" d={d} /><path className="s-pulse" pathLength="100" style={at(t)} d={d} /></g>)}
    {nodes.map(([x, y, w, name, t, out]) => (
      <g key={name} className="s-in" style={at(t)}>
        <rect className={out ? "s-out" : "s-box"} x={x} y={y} width={w} height="50" rx="6" />
        <text className={out ? "" : "s-light"} x={x + w / 2} y={y + 31} textAnchor="middle">{name}</text>
      </g>
    ))}
  </svg>
);
