import React from "react";
import { projects, groups } from "./projects";
import { base, pageUrl, Out, Header, Footer, Chips, Bars } from "./ui";

export default function Project({ p }) {
  const group = groups.find((g) => g[0] === p.group);
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
  return (
    <>
      <Header />
      <main id="main">
        <section className="band case">
          <p className="crumb"><a href={`${base}#${p.group}`}>← {group[1]}</a></p>
          <h1>{p.name}</h1>
          <p className="lead">{p.summary}</p>
          <p className="status">{p.status}</p>
          {(p.live || p.code) && <div className="actions">
            {p.live && <Out className="btn" href={p.live}>{p.group === "web" ? "Visit site" : "Open live app"}</Out>}
            {p.code && <Out className={p.live ? "btn line" : "btn"} href={p.code}>View code</Out>}
          </div>}
        </section>

        <section className="figures" aria-label="Key facts">{p.facts.map(([n, t]) => <p key={t}><strong>{n}</strong>{t}</p>)}</section>

        {p.images && <section className={`band shots${p.tall ? " tall" : ""}`}>
          {p.images.map(([src, alt]) => <img key={src} src={base + src} alt={alt} />)}
        </section>}

        <section className="band split">
          <div><h2>The problem</h2><p>{p.problem}</p></div>
          <div><h2>What I built</h2><ul className="ticks">{p.built.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </section>

        <section className="band mint">
          <h2>How it works</h2>
          <ol className="steps">{p.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </section>

        {p.bars && <section className="band"><h2>{p.barsTitle}</h2><Bars p={p} /><p className="soft note">{p.barsNote}</p></section>}

        <section className="band rule split">
          <div><h2>Decisions</h2>{p.choices.map(([q, a]) => <div className="qa" key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
          <div>
            {p.limits && <><h2>Limits</h2><p className="gap">{p.limits}</p></>}
            <h2>Built with</h2><Chips items={p.stack} />
          </div>
        </section>

        <nav className="pager" aria-label="More projects">
          <a href={pageUrl(prev)}><span>Previous</span>{prev.name}</a>
          <a href={pageUrl(next)}><span>Next</span>{next.name}</a>
        </nav>
      </main>
      <Footer />
    </>
  );
}
