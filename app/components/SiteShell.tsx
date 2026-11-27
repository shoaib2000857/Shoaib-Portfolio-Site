import Link from "next/link";
import Image from "next/image";
import { identity } from "../data/site";
import { ThemeToggle } from "./Appearance";
import { MainNav } from "./MainNav";

export function SiteHeader() {
  return (
    <header className="site-head">
      <div className="wrap site-head-inner">
        <Link href="/" className="brand" aria-label="Shoaib SSM, home">
          <Image
            className="brand-medallion"
            src="/images/ssm-medallion.webp"
            alt=""
            width={48}
            height={48}
            unoptimized
          />
          shoaibssm<span className="brand-period">.</span>
        </Link>
        <MainNav />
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
            <h2>Get in touch.</h2>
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
