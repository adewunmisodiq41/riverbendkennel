import Link from "next/link";
import { CONTACT } from "@/lib/contact";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center underline decoration-paper/40 underline-offset-4 transition-colors duration-200 hover:decoration-on-dark-accent hover:text-on-dark-accent";

export default function SiteFooter({ siteName }: { siteName: string }) {
  const socials = [
    CONTACT.instagram && { href: CONTACT.instagram, label: "Instagram" },
    CONTACT.facebook && { href: CONTACT.facebook, label: "Facebook" }
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">{siteName}</p>
          <p className="mt-3 max-w-prose text-paper/80">
            American Bullies bred for health, temperament and pedigree, a few litters a year.
          </p>
          <ul className="mt-4 flex gap-6">
            <li>
              <Link href="/announcements" className={linkClass}>
                Announcements
              </Link>
            </li>
            <li>
              <Link href="/blog" className={linkClass}>
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-paper/80">
          <p className="font-bold text-paper">Visit</p>
          {CONTACT.area && <p className="mt-3">{CONTACT.area}</p>}
          <p className={CONTACT.area ? "" : "mt-3"}>Visits by appointment.</p>
          <Link href="/contact" className={linkClass}>
            Arrange a visit
          </Link>
        </div>

        <div className="text-paper/80">
          <p className="font-bold text-paper">Get in touch</p>
          <ul className="mt-2">
            {CONTACT.phone && CONTACT.phoneHref && (
              <li>
                <a href={CONTACT.phoneHref} className={linkClass}>
                  {CONTACT.phone}
                </a>
              </li>
            )}
            {CONTACT.email && (
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                  {CONTACT.email}
                </a>
              </li>
            )}
            <li>
              <Link href="/contact" className={linkClass}>
                Send a message
              </Link>
            </li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-2 flex gap-6">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className={linkClass} rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-8 text-sm text-paper/70">
        <p>© {new Date().getFullYear()} {siteName}</p>
      </div>
    </footer>
  );
}
