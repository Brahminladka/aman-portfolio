import React, { useEffect, useState } from "react";
import FilesToDashboard from "./FilesToDashboard";
import MessToOrder from "./MessToOrder";
import { DashboardBuild, AutomationFlow } from "./HeroScenes";

// Component, description, and seconds until it has finished and been readable for a moment.
const scenes = [
  [FilesToDashboard, "Messy files become a clean table and chart", 6],
  [MessToOrder, "Scattered records pass through a gate into an ordered table", 8.6],
  [DashboardBuild, "A dashboard draws itself, chart by chart", 5.5],
  [AutomationFlow, "Data moves through cleaning and an AI check to a report", 6.5],
];

// Each page load continues from the scene after the last one this visitor saw.
const KEY = "hero-scene";
const firstScene = () => {
  try {
    const last = localStorage.getItem(KEY);
    return last === null ? 0 : (Number(last) + 1) % scenes.length || 0;
  } catch { return 0; }
};

export default function HeroArt() {
  const [i, setI] = useState(firstScene);
  useEffect(() => { try { localStorage.setItem(KEY, i); } catch { /* storage blocked: always start at the first */ } }, [i]);
  const [Scene, label, seconds] = scenes[i];

  // Move on when the scene finishes. In a background tab, wait until the visitor is back.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const next = () => { if (!document.hidden) setI((i + 1) % scenes.length); };
    const id = setTimeout(() => { next(); document.addEventListener("visibilitychange", next); }, seconds * 1000);
    return () => { clearTimeout(id); document.removeEventListener("visibilitychange", next); };
  }, [i, seconds]);

  return (
    <button type="button" className="art" onClick={() => setI((i + 1) % scenes.length)} aria-label={`${label}. Show the next animation`}>
      <Scene key={i} />
      <span className="art-next" aria-hidden="true">{scenes.map((_, n) => <i key={n} className={n === i ? "on" : ""} />)}</span>
    </button>
  );
}
