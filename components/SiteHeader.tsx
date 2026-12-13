"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Seven places, sentence case. Announcements and the blog live in the footer.
const NAV_LINKS = [
  { href: "/dogs", label: "Dogs for sale" },
  { href: "/studs", label: "Studs" },
  { href: "/litters", label: "Litters" },
  { href: "/breeding", label: "Breeding" },
  { href: "/pedigree", label: "Pedigrees" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export default function SiteHeader({ siteName, logoUrl }: { siteName: string; logoUrl?: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-display text-xl font-semibold text-text">
          {logoUrl && (
            <Image src={logoUrl} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
          )}
          {siteName}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-3 text-text/80 underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-text hover:decoration-line-strong aria-[current=page]:font-bold aria-[current=page]:text-text aria-[current=page]:decoration-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line-strong px-4 font-bold text-text transition-colors duration-200 hover:bg-surface lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-bg px-6 pb-4 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="flex min-h-12 items-center text-lg text-text aria-[current=page]:font-bold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
