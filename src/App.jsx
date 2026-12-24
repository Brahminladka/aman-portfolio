import React from "react";
import HeroName from "./components/HeroName";
import HeroArt from "./components/HeroArt";
import { links, figures, jobs, skills, certs } from "./data";
import { projects, groups } from "./projects";
import { base, pageUrl, Out, Header, Footer, Chips, Bars } from "./ui";

const Visual = ({ p }) => (
  <div className={`visual${p.images ? " photo" : ""}`} aria-hidden="true">
    {p.images ? <img src={base + p.images[0][0]} alt="" loading="lazy" />
      : p.bars ? <Bars p={{ ...p, bars: p.bars.slice(0, 4) }} />
      : <ol className="flow">{p.steps.slice(0, 6).map(([t]) => <li key={t}>{t}</li>)}</ol>}
  </div>
);

const Card = ({ p }) => (
  <article className="card">
    <Visual p={p} />
    <div className="body">
      <h4><a href={pageUrl(p)}>{p.name}</a></h4>
      <p className="line-text">{p.line}</p>
      <p className="soft">{p.summary}</p>
      <p className="fact"><strong>{p.fact[0]}</strong> {p.fact[1]}</p>
      <Chips items={p.stack.slice(0, 4)} />
      <div className="actions">
        <a className="btn small" href={pageUrl(p)} aria-label={`Read the ${p.name} case study`}>Read case study</a>
        {p.live && <Out className="btn small line" href={p.live} aria-label={`${p.name} live`}>Live</Out>}
        {p.code && <Out className="btn small line" href={p.code} aria-label={`${p.name} code`}>Code</Out>}
      </div>
    </div>
  </article>
);

export default function App() {
  return (
    <>
      <Header home />
      <main id="main">
        <section className="hero">
          <div className="intro">
            <div className="who">
              <img className="portrait" src={`${base}aman-tiwari.webp`} width="128" height="128" alt="Aman Tiwari" />
              <HeroName />
            </div>
            <p className="role">Data Analyst and AI Automation Engineer</p>
            <p className="headline">I turn messy data into decisions, and manual work into software.</p>
            <p>I'm based in Mumbai. I build dashboards, data pipelines and AI tools that people without a technical background use every day.</p>
            <div className="actions">
              <a className="btn" href="#work">See the case studies</a>
              <a className="btn line" href={links.cv} download>Download CV</a>
            </div>
          </div>
          <HeroArt />
        </section>

        <section className="figures" aria-label="Results">
          {figures.map(([n, t]) => <p key={n}><strong>{n}</strong>{t}</p>)}
        </section>

        <section id="work" className="band">
          <h2>Projects</h2>
          <nav className="pills" aria-label="Project types">
            {groups.map(([id, n]) => <a key={id} href={`#${id}`}>{n} <span>{projects.filter((p) => p.group === id).length}</span></a>)}
          </nav>
          {groups.map(([id, n, d]) => (
            <section key={id} id={id} className="group">
              <h3>{n}</h3><p className="soft">{d}</p>
              <div className="cards">{projects.filter((p) => p.group === id).map((p) => <Card key={p.slug} p={p} />)}</div>
            </section>
          ))}
        </section>

        <section id="experience" className="band rule">
          <h2>Experience</h2>
          <ol className="jobs">
            {jobs.map(([d, r, c, t]) => <li key={d}><span>{d}</span><div><h3>{r}</h3><b>{c}</b><p>{t}</p></div></li>)}
          </ol>
        </section>

        <section id="skills" className="band rule">
          <h2>Skills</h2>
          <dl className="skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section id="certifications" className="band rule">
          <h2>Certifications</h2>
          <div className="trio">
            {certs.map(([g, list]) => (
              <div key={g}><h3>{g}</h3>
                <ul className="certs">{list.map(([n, by, d, u]) => (
                  <li key={n}><b>{u ? <Out href={u}>{n}</Out> : n}</b><span>{by}{d && `, ${d}`}</span></li>
                ))}</ul></div>
            ))}
          </div>
          <p className="more"><Out href={links.credly}>See all badges on Credly</Out></p>
        </section>

        <section className="band rule split">
          <div><h2>Education</h2>
            <p><b>B.E. in Data Engineering</b><br />University of Mumbai, 2025</p>
            <p><b>Diploma in Computer Engineering</b><br />Maharashtra State Board, 2022</p></div>
          <div><h2>Research</h2>
            <p><b>StreetX: A Traffic Sign Detection System</b><br />IJRASET, paper IJRASET68043</p>
            <p>Real-time sign detection in Hindi, English and Marathi using YOLOv5, OpenCV and Arduino.</p></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
