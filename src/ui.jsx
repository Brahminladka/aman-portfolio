import React from "react";
import { links } from "./data";

export const base = import.meta.env.BASE_URL;
export const pageUrl = (p) => `${base}projects/${p.slug}/`;
export const Out = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>;

export const Header = ({ home }) => (
  <>
    <a className="skip" href="#main">Skip to content</a>
    <header className={home ? "bar home" : "bar"}>
      <a className="name" href={base}>Aman Tiwari</a>
      <nav aria-label="Main">
        <a href={`${base}#work`}>Projects</a><a href={`${base}#experience`}>Experience</a><a href={`${base}#skills`}>Skills</a><a href={`${base}#certifications`}>Certifications</a><a href="#contact">Contact</a>
      </nav>
      <a className="btn small" href={links.cv} download>CV</a>
    </header>
  </>
);

export const Footer = () => (
  <footer id="contact" className="band rule">
    <h2>Have a report or process that eats your week?</h2>
    <p className="soft">Tell me what you do by hand today, and I'll tell you what can be automated.</p>
    <div className="actions">
      <a className="btn" href={`mailto:${links.email}`}>{links.email}</a>
      <a className="btn line" href={`tel:${links.phone}`}>Call</a>
      <Out className="btn line" href={links.linkedin}>LinkedIn</Out>
      <Out className="btn line" href={links.github}>GitHub</Out>
    </div>
    <small className="soft">© {new Date().getFullYear()} Aman Dinesh Tiwari</small>
  </footer>
);

export const Chips = ({ items }) => <ul className="chips">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export function Bars({ p }) {
  const max = Math.max(...p.bars.map((b) => Math.abs(b[1])));
  const top = p.bars.some((b) => String(b[2]).includes("%")) ? 100 : max;
  return (
    <div className="bars">
      {p.bars.map(([k, v, t]) => (
        <div key={k}><span>{k}</span><i><b className={v < 0 ? "neg" : ""} style={{ width: `${(Math.abs(v) / top) * 100}%` }} /></i><em>{t}</em></div>
      ))}
    </div>
  );
}
