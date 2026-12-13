import InquiryForm from "@/components/InquiryForm";
import { getSettings } from "@/lib/actions/settings";
import { CONTACT } from "@/lib/contact";

export const metadata = { title: "Contact us" };

const linkClass =
  "inline-flex min-h-11 items-center text-text underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:decoration-text";

export default async function ContactPage() {
  const settings = await getSettings();
  const socials = [
    CONTACT.instagram && { href: CONTACT.instagram, label: "Instagram" },
    CONTACT.facebook && { href: CONTACT.facebook, label: "Facebook" }
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold text-text">Contact us</h1>
      <p className="mt-3 max-w-prose text-lg text-text/80">
        Ask about a dog, a stud or our breeding program. We reply within two days.
      </p>

      <div className="mt-12 grid gap-16 md:grid-cols-[1.3fr,1fr]">
        <div>
          <InquiryForm type="GENERAL" subjectLabel={settings.siteName} />
        </div>

        <div className="space-y-8 bg-surface p-8 md:self-start">
          {CONTACT.phone && CONTACT.phoneHref && (
            <div>
              <p className="font-bold text-text">Phone</p>
              <a href={CONTACT.phoneHref} className={linkClass}>
                {CONTACT.phone}
              </a>
            </div>
          )}
          {CONTACT.email && (
            <div>
              <p className="font-bold text-text">Email</p>
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
            </div>
          )}
          <div>
            <p className="font-bold text-text">Visits</p>
            {CONTACT.area && <p className="text-text/80">{CONTACT.area}</p>}
            <p className="text-text/80">By appointment. Use the form to arrange a time.</p>
          </div>
          {socials.length > 0 && (
            <div>
              <p className="font-bold text-text">Follow along</p>
              <div className="flex gap-6">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} className={linkClass} rel="noopener">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
