"use client";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "blog", label: "\"Blog\"", href: "/blog"},
  { id: "croakerverse", label: "Croakerverse", href: "/croakerverse" },
];

export default function Navbar() {
  // for reader view
  const [isVisible, setIsVisible] = useState(true);

  const handleScroll = useCallback(() => {
    const scroll = window.scrollY;

    const shouldBeVisible = scroll <= 240;
    if (shouldBeVisible === isVisible) return;


    setIsVisible(shouldBeVisible);
  }, [isVisible]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#2d2643] flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 gap-3 z-10">
      <div className="flex justify-between flex-1 gap-2">
        <Link
          href="/"
          className="pt-1 flex text-lg md:text-3xl font-bold text-[#ff99c9] hover:text-cyan-400"
        >
          Edith&apos;s Site!
        </Link>
      </div>
      <ul className="flex justify-center md:justify-end items-center gap-4 md:gap-8">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
