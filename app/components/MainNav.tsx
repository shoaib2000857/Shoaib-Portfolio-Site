"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

const destinations = [
  { href: "/projects", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
];

export function MainNav() {
  const path = usePathname();
  return (
    <NavigationMenu.Root aria-label="Main navigation">
      <NavigationMenu.List className="nav-list">
        {destinations.map(({ href, label }) => (
          <NavigationMenu.Item key={href}>
            <NavigationMenu.Link asChild active={path === href || path.startsWith(href + "/")}>
              <Link href={href}>{label}</Link>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
