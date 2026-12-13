import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/actions/settings";
import { getHomepageContent } from "@/lib/actions/homepage";
import { formatPrice, formatAgeLong, formatDate, tidyCase } from "@/lib/format";
import Button from "@/components/Button";
import NewsletterForm from "@/components/NewsletterForm";
import VideoShowcase from "@/components/VideoShowcase";

type Listing = {
  id: string;
  slug: string;
  name: string;
  breed: string;
  birthDate: Date | null;
  images: { url: string; altText: string | null }[];
};

export default async function HomePage() {
  const [settings, homepage, videos, dogs, studs, litters, announcements, posts, testimonials, program] =
    await Promise.all([
      getSettings(),
      getHomepageContent(),
      prisma.video.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
      prisma.dog.findMany({
        where: { status: "AVAILABLE" },
        orderBy: { createdAt: "desc" },
        take: 3,
        include: { images: { take: 1, orderBy: { sortOrder: "asc" } } }
      }),
      prisma.stud.findMany({
        where: { isAvailable: true },
        orderBy: { createdAt: "desc" },
        take: 3,
        include: { images: { take: 1, orderBy: { sortOrder: "asc" } } }
      }),
      prisma.litter.findMany({
        orderBy: { expectedDate: "asc" },
        take: 3,
        include: { images: { take: 1, orderBy: { sortOrder: "asc" } } }
      }),
      prisma.announcement.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
        take: 3
      }),
      prisma.blogPost.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
        take: 3
      }),
      prisma.testimonial.findMany({ where: { isFeatured: true }, take: 4 }),
      prisma.breedingProgram.findFirst({ where: { isFeatured: true } })
    ]);

  return (
    <>
      {/* HERO */}
      <section className="bg-bg">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-text md:text-5xl">
              {homepage.heroHeadline}
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-text/80">
              {homepage.heroSubtext}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/dogs">View dogs for sale</Button>
              <Button href="/studs" variant="secondary">Meet our studs</Button>
            </div>
          </div>

          <div className="registry-frame bg-surface p-2">
            {homepage.heroPhotoUrl ? (
              <Image
                src={homepage.heroPhotoUrl}
                alt={`A dog from the ${settings.siteName} kennel`}
                width={640}
                height={800}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center text-sm text-text/70">
                Add a hero photo in the admin homepage settings.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <VideoShowcase videos={videos} />

      {/* DOGS FOR SALE */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHead title="Dogs for sale" href="/dogs" linkLabel="View all dogs" />
        {dogs.length === 0 ? (
          <p className="mt-6 max-w-prose text-text/70">
            No dogs are available right now. Join the waitlist below to hear about the next litter first.
          </p>
        ) : (
          <Listings
            items={dogs}
            hrefBase="/dogs"
            priceOf={(d) => formatPrice(d.priceCents)}
          />
        )}
      </section>

      {/* STUDS */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHead title="Available studs" href="/studs" linkLabel="View all studs" />
          {studs.length === 0 ? (
            <p className="mt-6 max-w-prose text-text/70">
              Our stud roster is being updated. Get in touch and we’ll tell you who is available.
            </p>
          ) : (
            <Listings
              items={studs}
              hrefBase="/studs"
              priceOf={(s) => `${formatPrice(s.studFeeCents)} stud fee`}
            />
          )}
        </div>
      </section>

      {/* BREEDING */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-text">Breeding services</h2>
            <Link
              href="/breeding"
              className="mt-4 inline-flex min-h-11 items-center text-text underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:decoration-text"
            >
              How our program works
            </Link>
          </div>
          <div>
            {program && (
              <h3 className="font-display text-2xl font-semibold text-text">
                {tidyCase(program.title).replace(/\s+(x|•|·)\s+/i, " × ")}
              </h3>
            )}
            <p className="mt-3 max-w-prose text-lg leading-relaxed text-text/80">
              {program?.summary ??
                "We plan a few litters each year around health clearances and temperament, not a calendar. Every pairing is chosen to improve on the last generation."}
            </p>
          </div>
        </div>
      </section>

      {/* LITTERS: only shown when one is planned */}
      {litters.length > 0 && (
        <section className="bg-pine text-paper">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionHead title="Upcoming litters" href="/litters" linkLabel="View all litters" onDark />
            <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {litters.map((litter) => (
                <li key={litter.id}>
                  <p className="font-display text-xl font-semibold">
                    {litter.sireName} × {litter.damName}
                  </p>
                  <p className="mt-1 text-paper/80">
                    {tidyCase(litter.breed)}, expected {formatDate(litter.expectedDate)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* NEWS: only shown when something is published */}
      {(announcements.length > 0 || posts.length > 0) && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-16 md:grid-cols-2">
            {announcements.length > 0 && (
              <div>
                <SectionHead title="Announcements" href="/announcements" linkLabel="All announcements" small />
                <ul className="mt-6 space-y-6">
                  {announcements.map((a) => (
                    <li key={a.id}>
                      <Link
                        href={`/announcements/${a.slug}`}
                        className="font-display text-lg font-semibold text-text underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-text"
                      >
                        {a.title}
                      </Link>
                      <p className="mt-1 text-sm text-text/70">{formatDate(a.publishedAt)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {posts.length > 0 && (
              <div>
                <SectionHead title="From the blog" href="/blog" linkLabel="All posts" small />
                <ul className="mt-6 space-y-6">
                  {posts.map((post) => (
                    <li key={post.id}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-display text-lg font-semibold text-text underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-text"
                      >
                        {post.title}
                      </Link>
                      {post.excerpt && <p className="mt-1 text-text/70">{post.excerpt}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-display text-3xl font-semibold text-text">What families say</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.id}>
                  <blockquote className="font-display text-xl leading-snug text-text [hanging-punctuation:first]">
                    <span aria-hidden="true" className="-ml-[0.45em]">“</span>
                    {t.quote}
                    <span aria-hidden="true">”</span>
                  </blockquote>
                  <figcaption className="mt-4 text-text/70">
                    {t.authorName}
                    {t.location ? `, ${t.location}` : ""}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold">Hear about the next litter first</h2>
            <p className="mt-3 max-w-prose text-paper/80">
              {litters.length === 0
                ? "No litters are planned right now. We send one short email when a litter is planned, when it’s born, and when the puppies are ready to go home."
                : "One short email when a litter is planned, when it’s born, and when the puppies are ready to go home."}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-bg">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2 md:items-center">
          <h2 className="font-display text-3xl font-semibold text-text">
            Questions about a dog, stud or litter?
          </h2>
          <div>
            <p className="max-w-prose text-lg text-text/80">
              Send us a message and we’ll reply within two days.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="secondary">Send a message</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  title,
  href,
  linkLabel,
  onDark = false,
  small = false
}: {
  title: string;
  href: string;
  linkLabel: string;
  onDark?: boolean;
  small?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 className={`font-display font-semibold ${small ? "text-2xl" : "text-3xl"} ${onDark ? "" : "text-text"}`}>
        {title}
      </h2>
      <Link
        href={href}
        className={`inline-flex min-h-11 items-center underline underline-offset-4 transition-colors duration-200 ${
          onDark
            ? "text-on-dark-accent decoration-on-dark-accent/50 hover:decoration-on-dark-accent"
            : "text-text decoration-line-strong hover:decoration-text"
        }`}
      >
        {linkLabel}
      </Link>
    </div>
  );
}

/** One listing gets a wide feature layout; two or more sit in a grid. */
function Listings<T extends Listing>({
  items,
  hrefBase,
  priceOf
}: {
  items: T[];
  hrefBase: string;
  priceOf: (item: T) => string;
}) {
  const single = items.length === 1;
  return (
    <div className={single ? "mt-8" : "mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"}>
      {items.map((item) => {
        const name = tidyCase(item.name);
        const image = item.images[0];
        return (
          <Link
            key={item.id}
            href={`${hrefBase}/${item.slug}`}
            className={`group block ${single ? "grid gap-8 md:grid-cols-[3fr_2fr] md:items-end" : ""}`}
          >
            <div className="aspect-[4/3] overflow-hidden bg-surface">
              {image ? (
                <Image
                  src={image.url}
                  alt={looksLikeHash(image.altText) ? `${name}, ${tidyCase(item.breed)}` : image.altText!}
                  width={single ? 800 : 480}
                  height={single ? 600 : 360}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-text/70">
                  Photo coming soon
                </div>
              )}
            </div>
            <div className={single ? "" : "mt-4"}>
              <p
                className={`font-display font-semibold text-text underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-text ${
                  single ? "text-3xl" : "text-xl"
                }`}
              >
                {name}
              </p>
              <p className="mt-1 text-text/70">
                {tidyCase(item.breed)}, {formatAgeLong(item.birthDate)}
              </p>
              <p className={`mt-2 font-bold tabular-nums text-text ${single ? "text-xl" : ""}`}>{priceOf(item)}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/** Uploads without alt text were saved with the file hash as alt; treat those as missing. */
function looksLikeHash(alt?: string | null) {
  return !alt || /^[0-9a-f]{16,}$/i.test(alt.trim());
}
