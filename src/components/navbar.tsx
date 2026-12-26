"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "blog", label: "\"Blog\"", href: "/blog" },
  { id: "croakerverse", label: "Croakerverse", href: "/croakerverse" },
];

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 h-(--nav-h) w-full border-b-4 border-white bg-black">
          <div className="mx-auto flex h-full max-w-5xl items-center justify-center gap-2 px-2 sm:justify-between sm:gap-3 sm:px-4">        <Link
          href="/"
          className="site-link hidden truncate text-xl font-black uppercase sm:block md:text-2xl"
        >
          Edith&apos;s Site!
        </Link>
        <ul className="flex items-center gap-2 sm:gap-3 md:gap-4">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="site-link site-button px-2 py-1.5 text-xs sm:px-3 sm:text-sm"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
