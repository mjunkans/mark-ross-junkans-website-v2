"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/books", label: "Books" },
  { href: "/blog", label: "Essays" },
  { href: "/speaking", label: "Speaking" },
  { href: "/podcast", label: "Podcast" },
  { href: "/about", label: "About" },
];

// Shown in the mobile menu only; on desktop these live in the footer.
const moreLinks = [
  { href: "/store", label: "Store" },
  { href: "/contact", label: "Contact" },
];

const linkBase = "transition-colors";
const linkIdle = "text-ink-muted hover:text-ink";
const linkActive = "text-ink font-medium";
const subscribe =
  "inline-block px-5 py-3 rounded border border-ink/40 text-ink font-medium transition-colors hover:bg-navy hover:text-paper hover:border-navy";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="bg-paper border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6 py-4 md:py-6">
          <Link
            href="/"
            className="font-newsreader text-xl md:text-2xl font-medium text-ink transition-colors hover:text-bronze"
          >
            Mark Ross Junkans
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-6 lg:gap-9">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`text-[15px] py-3 ${linkBase} ${
                      isActive(link.href) ? linkActive : linkIdle
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#subscribe" className={`text-[15px] ${subscribe}`}>
                  Subscribe
                </Link>
              </li>
            </ul>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden -mr-2 w-11 h-11 flex items-center justify-center text-ink transition-colors hover:text-bronze"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <svg
              aria-hidden="true"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav aria-label="Main" className="md:hidden pb-6 animate-fade-in">
            <ul className="flex flex-col">
              {[...navLinks, ...moreLinks].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block py-3 text-base ${linkBase} ${
                      isActive(link.href) ? linkActive : linkIdle
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="/#subscribe"
                  onClick={() => setMobileOpen(false)}
                  className={`text-base ${subscribe}`}
                >
                  Subscribe
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
