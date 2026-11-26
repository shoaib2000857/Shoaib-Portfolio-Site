import Link from "next/link";
import { identity, papers } from "../data/site";
import { projects } from "../data/work";
import { ObjectiveField } from "./ObjectiveField";
import { Publication } from "./Publication";
import { WorkCard } from "./WorkCard";

export function Home() {
  return (
    <main id="main" className="wrap home">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">
            <span /> {identity.location}
          </p>
          <h1 id="home-title">
            Researching intelligence.
            <br />
            <em>Engineering systems.</em>
          </h1>
          <p className="hero-intro">
            I’m <strong>{identity.name}</strong>, a computer science student working on reliable AI,
            numerical algorithms, and the systems that make them useful.
          </p>
          <div className="hero-actions">
            <Link href="#work" className="button button-primary">
              Explore my work <span aria-hidden="true">↘</span>
            </Link>
            <a className="button button-outline" href={identity.resume}>
              Résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-figure">
          <ObjectiveField />
        </div>
      </section>

      <div className="credentials" aria-label="Current affiliations">
        <div>
          <span className="eyebrow">Research</span>
          <span>LLM Lens</span>
        </div>
        <div>
          <span className="eyebrow">Applied AI</span>
          <span>AICTE Cyber Security Cell</span>
        </div>
        <div>
          <span className="eyebrow">Education</span>
          <span>IIT Madras · KMIT</span>
        </div>
      </div>

      <section id="work" className="section-space">
        <div className="section-head" data-reveal>
          <h2>Selected work</h2>
          <Link href="/projects" className="text-link">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="work-grid">
          {projects.slice(0, 4).map((project, index) => (
            <WorkCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section id="research" className="section-space">
        <div className="section-head" data-reveal>
          <h2>Research &amp; publications</h2>
          <Link href="/research" className="text-link">
            Research overview <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="publication-list">
          {papers.map((paper) => (
            <Publication key={paper.number} paper={paper} />
          ))}
        </div>
      </section>

      <section id="about" className="section-space home-about" data-reveal>
        <div>
          <p className="eyebrow">About</p>
          <h2>Curiosity travels well.</h2>
        </div>
        <div>
          <p>
            I study computer science at KMIT and data science at IIT Madras. Outside engineering,
            I’m drawn to aerospace, astronomy, cars, books, and Star Wars.
          </p>
          <Link id="experience" href="/about#experience" className="text-link">
            More about me <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
