"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent (light text) only when sitting over the home hero.
  const overHero = isHome && !scrolled;
  const solid = !overHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-cream/90 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" aria-label="The Kutumb Cafe home">
          <Logo light={overHero} />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors ${
                  solid
                    ? active
                      ? "text-clay"
                      : "text-espresso/80 hover:text-clay"
                    : active
                    ? "text-gold"
                    : "text-cream/90 hover:text-gold"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-cream shadow-sm transition-all hover:bg-clay-600 hover:shadow-md"
          >
            Reserve a Table
          </Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden ${
            solid || open ? "text-espresso" : "text-cream"
          }`}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-current transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden bg-cream/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-96 border-t border-espresso/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-base font-medium hover:bg-cream-100 ${
                pathname === l.href ? "text-clay" : "text-espresso/85"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-clay px-5 py-3 text-center text-sm font-semibold text-cream"
          >
            Reserve a Table
          </Link>
        </div>
      </div>
    </header>
  );
}
