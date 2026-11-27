import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Adapted from Magic UI’s Interactive Hover Button. See licenses/magic-ui.txt.
export function InteractiveHoverLink({ href, children }: { href: string; children: string }) {
  return (
    <Link className="interactive-link" href={href}>
      <span className="interactive-rest">
        <i aria-hidden="true" />
        <span>{children}</span>
      </span>
      <span className="interactive-active" aria-hidden="true">
        {children}
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}
