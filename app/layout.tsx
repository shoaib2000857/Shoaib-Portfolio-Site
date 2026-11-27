import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Appearance } from "./components/Appearance";
import { SiteHeader, SiteFooter } from "./components/SiteShell";
import { identity } from "./data/site";

const description =
  "Shoaib Sadiq Salehmohamed’s portfolio of reliable AI research, numerical optimization, and systems engineering.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shoaibssm.me"),
  icons: { icon: { url: "/images/ssm-medallion.webp", sizes: "192x192", type: "image/webp" } },
  title: { default: `${identity.name} · Research & systems`, template: "%s · Shoaib SSM" },
  description,
  openGraph: { title: identity.name, description, type: "website", siteName: "Shoaib SSM" },
  twitter: { card: "summary", title: identity.name, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Appearance>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Appearance>
      </body>
    </html>
  );
}
