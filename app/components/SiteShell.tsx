import Link from "next/link";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { identity } from "../data/site";
import { ThemeToggle } from "./Appearance";
import { MainNav } from "./MainNav";
import { Pixel } from "./Pixel";

export function SiteHeader() {
  return (
    <header className="site-head" id="top">
      <div className="wrap site-head-inner">
        <Link href="/" className="brand" aria-label="Shoaib SSM, home">
          <Pixel name="visitor" />
          <span>
            shoaib<span className="accent">.</span>ssm
          </span>
        </Link>
        <MainNav />
        <div className="header-actions">
          <ThemeToggle />
          <a href={identity.resume} target="_blank" rel="noopener" className="resume-link">
            Résumé <ArrowUpRight aria-hidden="true" size={17} />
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
            <h2>
              Say hello
              <span className="cursor" aria-hidden="true">
                _
              </span>
            </h2>
            <p>Have a research question or a project in mind?</p>
          </div>
          <a className="button button-primary" href={`mailto:${identity.email}`}>
            <Mail size={18} aria-hidden="true" /> {identity.email}
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {identity.name}
          </span>
          <div>
            <a href={identity.github}>GitHub ↗</a>
            <a href={identity.linkedin}>LinkedIn ↗</a>
            <a href={identity.leetcode}>LeetCode ↗</a>
          </div>
          <a href="#top">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
