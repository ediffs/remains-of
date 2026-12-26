"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/croakerverse", label: "Croakerverse" },
  { href: "/blog", label: "Blog" },
];

export default function SiteNav() {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav aria-label="Main" className="site-nav">
      {LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(href) ? "page" : undefined}
          className="site-link site-button shrink-0 px-3 py-1.5 text-sm"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
