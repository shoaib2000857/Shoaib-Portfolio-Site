import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { identity, papers } from "../data/site";
import { projects } from "../data/work";
import { Pixel } from "./Pixel";
import { Publication } from "./Publication";
import { Workstation } from "./Workstation";
import { ProjectArt } from "./ProjectArt";

const highlights = [
  {
    icon: "trophy",
    title: "SIH 2025 Winner",
    detail: "Smart India Hackathon",
    href: "/projects/tattvadrishti",
  },
  {
    icon: "papers",
    title: "AI Researcher",
    detail: `${papers.length} preprints on arXiv`,
    href: "/research",
  },
  {
    icon: "cap",
    title: "Dual Degree Student",
    detail: "B.Tech at KMIT + BS at IIT Madras",
    href: "/about#education",
  },
] as const;

function Socials() {
  return (
    <div className="socials">
      <a href={identity.github} aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 .65A11.6 11.6 0 0 0 8.33 23.25c.58.1.8-.26.8-.57v-2.16c-3.24.7-3.92-1.38-3.92-1.38-.52-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.18.08 1.8 1.2 1.8 1.2 1.04 1.8 2.74 1.28 3.41.98.1-.76.4-1.28.75-1.57-2.58-.3-5.29-1.3-5.29-5.74 0-1.27.46-2.31 1.2-3.12-.12-.29-.52-1.48.12-3.09 0 0 .98-.31 3.2 1.19a11.23 11.23 0 0 1 5.82 0c2.23-1.5 3.2-1.2 3.2-1.2.65 1.62.25 2.81.13 3.1.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.2c0 .3.2.67.79.56A11.6 11.6 0 0 0 12 .65z" />
        </svg>
      </a>
      <a href={identity.linkedin} aria-label="LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3 1.5h18q1.5 0 1.5 1.5v18q0 1.5-1.5 1.5H3q-1.5 0-1.5-1.5V3q0-1.5 1.5-1.5M4.6 9.4v10h3.1v-10zm1.56-5a1.8 1.8 0 1 0 .01 3.6 1.8 1.8 0 0 0-.01-3.6m3.6 5v10h3.1v-4.95c0-1.3.25-2.55 1.87-2.55 1.6 0 1.63 1.5 1.63 2.65v4.85h3.1v-5.5c0-2.69-.58-4.76-3.73-4.76-1.52 0-2.55.84-2.97 1.63h-.04V9.4z"
          />
        </svg>
      </a>
      <a href={`mailto:${identity.email}`} aria-label="Email Shoaib" title="Email">
        <Mail strokeWidth={2} />
      </a>
    </div>
  );
}

export function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="home-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hello mono">
              <span aria-hidden="true">&gt;</span> Hello, world!
              <span className="cursor" aria-hidden="true">
                _
              </span>
            </p>
            <h1 id="home-title">
              Shoaib Sadiq
              <br />
              Salehmohamed
              <span className="period" aria-hidden="true" />
            </h1>
            <p className="intro">
              I’m an <strong>AI researcher</strong> and <strong>systems engineer</strong> in
              Hyderabad, India. I study why language models hallucinate and build everything from
              Linux runtimes to autonomous rovers.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View projects <ArrowDown size={18} aria-hidden="true" />
              </a>
              <Socials />
            </div>
          </div>
          <Workstation />
        </div>
      </section>
      <div className="highlights">
        <div className="wrap highlight-row">
          {highlights.map((h) => (
            <Link href={h.href} key={h.icon}>
              <Pixel name={h.icon} />
              <span>
                <strong>{h.title}</strong>
                <small>{h.detail}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <section id="work" className="wrap section-space">
        <div className="section-head">
          <h2>
            <Pixel name="folder" />
            Selected projects
          </h2>
          <Link href="/projects" className="text-link">
            All projects <ArrowRight size={17} />
          </Link>
        </div>
        <div className="featured">
          {["tattvadrishti", "niryukti", "sarpulse"].map((slug) => {
            const item = projects.find((p) => p.slug === slug)!;
            return (
              <Link key={slug} href={`/projects/${slug}`} data-reveal>
                <ProjectArt slug={slug} />
                <h3>
                  {item.name} <ArrowUpRight size={22} />
                </h3>
                <p>{item.summary}</p>
                <div className="mono">{item.stack.slice(0, 3).join(" / ")}</div>
              </Link>
            );
          })}
        </div>
      </section>
      <section id="research" className="wrap section-space">
        <div className="section-head">
          <h2>
            <Pixel name="papers" />
            Research
          </h2>
          <Link className="text-link" href="/research">
            All research <ArrowRight size={17} />
          </Link>
        </div>
        <div className="publication-list">
          {papers.map((p) => (
            <Publication key={p.number} paper={p} />
          ))}
        </div>
      </section>
      <section id="about" className="wrap section-space personal" data-reveal>
        <h2>
          <Pixel name="heart" />
          Off the clock
        </h2>
        <div>
          <p>
            I’ve been hooked on tech since before I could talk. These days I’m usually tinkering
            with Arch Linux, reading a paperback, or rewatching Star Wars.
          </p>
          <Link href="/about" className="text-link">
            More about me <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
