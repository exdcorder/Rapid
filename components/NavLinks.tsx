"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/data";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");

export default function NavLinks() {
  const path = norm(usePathname() || "/");
  return (
    <nav className="topnav" aria-label="Main">
      {nav.main.map((l) => (
        <Link key={l.href} href={l.href} aria-current={norm(l.href) === path ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
