import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { identity, papers } from "../data/site";
import { projects } from "../data/work";
import { InteractiveHoverLink } from "./InteractiveHoverLink";
import { ObjectiveField } from "./ObjectiveField";
import { Publication } from "./Publication";
import { Stack, WorkCard } from "./WorkCard";

export function Home() {
  const [niryukti, ...otherProjects] = projects;
  return (
    <main id="main" className="home">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="location">
            <MapPin size={15} aria-hidden="true" />
            {identity.location}
          </p>
          <h1 id="home-title">
            Shoaib Sadiq
            <br />
            <em>Salehmohamed.</em>
          </h1>
          <p className="hero-intro">
            I study how language models get things wrong. I also build software, from a sparse
            optimization engine to a rover I took into the field.
          </p>
          <div className="hero-actions">
            <InteractiveHoverLink href="#work">See my work</InteractiveHoverLink>
            <Link href="/research" className="quiet-link">
              Read my research <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className="photo-sheet hero-figure">
          <div className="photo-mount">
            <Image
              src="/images/earthrise.webp"
              alt="Earth above the grey lunar horizon, photographed from Apollo 8."
              width={1400}
              height={1400}
              sizes="(max-width: 760px) 92vw, 43vw"
              priority
              unoptimized
            />
          </div>
          <figcaption>
            <span>
              <i>Earthrise</i> · Apollo 8, 1968
            </span>
            <a href="https://images.nasa.gov/details/as08-14-2383">NASA / Bill Anders ↗</a>
          </figcaption>
        </figure>
      </section>

      <div className="wrap credentials" aria-label="Current affiliations">
        <div>
          <span className="eyebrow">Research</span>
          <span>LLM Lens</span>
        </div>
        <div>
          <span className="eyebrow">Applied AI</span>
          <span>AICTE Cyber Security Cell</span>
        </div>
        <div>
          <span className="eyebrow">Studying at</span>
          <span>IIT Madras · KMIT</span>
        </div>
      </div>

      <section id="work" className="wrap section-space">
        <div className="section-head" data-reveal>
          <h2>Selected work</h2>
          <Link className="text-link" href="/projects">
            All projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <article className="feature-spread">
          <div data-reveal>
            <p className="eyebrow">{niryukti.category} · Private source</p>
            <h3>
              <Link href="/projects/niryukti">{niryukti.name}</Link>
            </h3>
            <p>
              I wrote a solver in C++ to explore how sparse optimization problems behave on CPUs and
              GPUs. The engine handles linear and quadratic models, including mixed-integer
              problems.
            </p>
            <Stack items={niryukti.stack} />
            <Link href="/projects/niryukti" className="quiet-link">
              Read about Niryukti <ArrowDownRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ObjectiveField />
        </article>
        <article className="radar-spread" data-reveal>
          <figure>
            <Image
              src="/images/majuli-radar.webp"
              alt="Radar backscatter showing braided channels of the Brahmaputra near Majuli."
              width={960}
              height={724}
              unoptimized
            />
            <figcaption>Brahmaputra–Majuli · NISAR HH · 14 October 2026</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Earth observation</p>
            <h3>SARPulse</h3>
            <p>
              Our NASA Space Apps team compared repeat radar observations over Assam and the
              Netherlands. The map lets you follow a candidate water change back to the image pair
              that produced it.
            </p>
            <Link href="/projects/sarpulse" className="quiet-link">
              View the investigation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <div className="project-list">
          {otherProjects.slice(0, 3).map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="research" className="wrap section-space">
        <div className="section-head" data-reveal>
          <h2>Research papers</h2>
          <Link href="/research" className="text-link">
            Research overview <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="publication-list">
          {papers.map((paper) => (
            <Publication key={paper.number} paper={paper} />
          ))}
        </div>
      </section>

      <section id="about" className="wrap section-space personal-note" data-reveal>
        <h2>Outside the lab</h2>
        <div>
          <p>
            Alongside computer science at KMIT, I’m studying data science at IIT Madras. Away from
            my desk, my interests tend toward aerospace, astronomy, cars, and Star Wars.
          </p>
          <Link id="experience" href="/about" className="quiet-link">
            More about me <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
