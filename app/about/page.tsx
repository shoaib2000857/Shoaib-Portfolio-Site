import type { Metadata } from "next";
import { Pixel } from "../components/Pixel";
import Link from "next/link";
import { capabilities, education, experience, identity } from "../data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Shoaib Sadiq Salehmohamed’s experience, education, and interests.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main" className="wrap interior">
      <header className="interior-head">
        <p className="eyebrow">About · {identity.location}</p>
        <h1>{identity.name}</h1>
        <p>
          I installed Windows XP on my own at eight. The part I remember best is the pile of
          software CDs I had to work through afterwards. By sixth grade I was writing code. These
          days I run Arch Linux, study computer science at KMIT and data science at IIT Madras, and
          research what happens inside a language model when it gets an answer wrong.
        </p>
        <a download href={identity.resume} className="button button-outline">
          Download résumé <span aria-hidden="true">↗</span>
        </a>
      </header>
      <section id="experience">
        <div className="section-head">
          <h2>Experience</h2>
        </div>
        <div className="publication-list">
          {experience.map((entry) => (
            <article className="publication" key={entry.org} data-reveal>
              <div className="publication-meta mono">
                <span>{entry.period}</span>
                <span>{entry.org}</span>
              </div>
              <div>
                <h3>{entry.role}</h3>
                <p>{entry.description}</p>
                {"link" in entry && (
                  <a href={entry.link.href} className="text-link">
                    {entry.link.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="education" className="section-space">
        <div className="section-head">
          <h2>
            <Pixel name="cap" />
            Education
          </h2>
        </div>
        <div className="research-questions">
          {education.map((entry) => (
            <article key={entry.school} data-reveal>
              <p className="eyebrow">{entry.period}</p>
              <h3>{entry.school}</h3>
              <p>
                {entry.degree} · {entry.score}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-space">
        <div className="section-head">
          <h2>
            <Pixel name="trophy" />
            Milestones
          </h2>
        </div>
        <ul className="milestones">
          <li>
            <Link href="/projects/tattvadrishti">Smart India Hackathon 2025 winner ↗</Link>
          </li>
          <li>
            <Link href="/projects/paytm-vyapaar-mesh">
              Paytm Build for India AI Hackathon, Hyderabad winner ↗
            </Link>
          </li>
          <li>
            <Link href="/projects/rakshak">Rakshak patent application published ↗</Link>
          </li>
          <li>
            <a href={identity.leetcode}>LeetCode Guardian · 2,127 contest rating ↗</a>
          </li>
        </ul>
      </section>
      <section className="section-space">
        <div className="section-head">
          <h2>Working toolchain</h2>
        </div>
        <div className="research-questions">
          {capabilities.map((entry) => (
            <article key={entry.label} data-reveal>
              <h3>{entry.label}</h3>
              <p>{entry.items.join(" · ")}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
