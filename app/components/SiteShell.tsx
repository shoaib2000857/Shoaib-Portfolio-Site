import Link from "next/link";
import { identity } from "../data/site";
import { ThemeToggle } from "./Appearance";

export function SiteHeader() {
  return (
    <header className="site-head">
      <div className="wrap site-head-inner">
        <Link href="/" className="brand" aria-label="Shoaib SSM, home">
          <span aria-hidden="true" className="brand-mark">
            S
          </span>
          shoaibssm<span className="brand-period">.</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/projects">Work</Link>
          <Link href="/research">Research</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a href={identity.resume} className="resume-link">
            Résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="site-foot">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s talk.</h2>
          </div>
          <div className="footer-contact">
            <p>I’m open to research collaborations and engineering opportunities.</p>
            <a className="button button-primary" href={`mailto:${identity.email}`}>
              Send an email <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <Link href="/" className="footer-name">
            {identity.name}
          </Link>
          <div>
            <a href={identity.github}>GitHub ↗</a>
            <a href={identity.linkedin}>LinkedIn ↗</a>
            <a href={identity.leetcode}>LeetCode ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
