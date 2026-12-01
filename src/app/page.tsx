import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";
import { books } from "@/data/books";
import { getPostBySlug, getRecentPosts, type BlogPost } from "@/data/blog";
import { ventures } from "@/data/ventures";

export const metadata: Metadata = {
  title: "Mark Ross Junkans | Faith & Technology Author",
  description:
    "Christian author exploring faith and AI, business as mission, and daily devotionals. Books, speaking, and AI tools for church leaders.",
  openGraph: {
    title: "Mark Ross Junkans | Faith & Technology Author, Entrepreneur",
    description:
      "Christian author and entrepreneur at the intersection of faith, technology, and ventures as mission. Books on AI, devotionals, and practical ministry tools.",
    url: "https://markrossjunkans.com",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mark Ross Junkans — Author, Entrepreneur, Restless Thinker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mjunkans",
    creator: "@mjunkans",
  },
  keywords: [
    "faith and technology",
    "faith and AI",
    "Christian author",
    "business as mission",
    "devotional books",
    "AI for pastors",
    "Christian entrepreneur",
    "faith driven entrepreneur",
  ],
  alternates: {
    canonical: "https://markrossjunkans.com",
  },
};

// Essays shown under "Start with these essays". Edit this list to change the
// picks; any slug that no longer exists is skipped, and the most recent posts
// fill the gaps.
const FEATURED_ESSAY_SLUGS = [
  "what-are-humans-for-when-genius-is-free",
  "the-church-needs-a-rule-of-life-for-ai",
  "the-faith-is-learned-in-bodies",
];

function getFeaturedEssays(): BlogPost[] {
  const picked = FEATURED_ESSAY_SLUGS.map((slug) => getPostBySlug(slug)).filter(
    (post): post is BlogPost => Boolean(post)
  );
  const fill = getRecentPosts(6).filter((post) => !picked.includes(post));
  return [...picked, ...fill].slice(0, 3);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function estimateReadTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 230));
  return `${minutes} min read`;
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

const container = "max-w-7xl mx-auto px-5 sm:px-8 lg:px-12";
const eyebrow = "text-[13px] font-semibold tracking-[0.16em] uppercase";
const sectionHeading =
  "font-newsreader font-normal text-3xl md:text-[42px] leading-[1.15]";

export default function HomePage() {
  const [flagship, ...otherBooks] = books;
  const [latest] = getRecentPosts(1);
  const essays = getFeaturedEssays();

  return (
    <div className="bg-paper text-ink selection:bg-bronze/20 selection:text-ink">
      {/* ── Hero ── */}
      <section className={`${container} pt-10 pb-16 md:pt-14 md:pb-24`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col gap-6 md:gap-7">
            <p className={`${eyebrow} text-bronze`}>Faith in an age of machines</p>
            <h1 className="font-newsreader font-normal text-[40px] leading-[1.08] tracking-[-0.015em] sm:text-6xl lg:text-[68px] lg:leading-[1.06]">
              What happens to faith when machines can <em>preach?</em>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-muted md:text-[19px]">
              I&apos;m Mark Ross Junkans, an ordained pastor, author and
              entrepreneur. I write about following Jesus in a world that&apos;s
              automating everything.
            </p>
            <NewsletterSignup
              variant="compact"
              tone="light"
              buttonLabel="Get new essays by email"
              className="mt-2 max-w-xl"
            />
            <p className="text-[15px] text-ink-muted">
              Essays on faith and AI. No spam, unsubscribe any time.
            </p>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded">
            <Image
              src="/images/e2e238733b_6268_0_1753817246.png"
              alt="Mark Ross Junkans"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>

      {/* ── Latest essay ── */}
      {latest && (
        <Link
          href={`/blog/${latest.slug}`}
          className="group block border-t border-ink/15 transition-colors hover:bg-paper-deep"
        >
          <div
            className={`${container} flex flex-col gap-2 py-6 md:flex-row md:items-center md:gap-6`}
          >
            <span className={`${eyebrow} text-xs text-bronze`}>Latest essay</span>
            <span className="flex-1 font-newsreader text-xl">{latest.title}</span>
            <span className="flex items-center gap-2 text-[15px] font-medium">
              Read <Arrow />
            </span>
          </div>
        </Link>
      )}

      {/* ── Flagship book ── */}
      <section id="book" className="bg-navy text-sand">
        <div
          className={`${container} grid items-center gap-12 py-16 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-20 md:py-24`}
        >
          <a
            href={flagship.buyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto block w-full max-w-[260px] md:max-w-[320px]"
          >
            <Image
              src={flagship.coverImage}
              alt={`${flagship.title}, book cover`}
              width={640}
              height={960}
              sizes="(min-width: 768px) 320px, 260px"
              className="h-auto w-full rounded-sm shadow-[0_32px_64px_rgba(0,0,0,0.6)] ring-1 ring-sand/15"
            />
          </a>
          <div className="flex flex-col gap-6">
            <p className={`${eyebrow} text-brass`}>The book</p>
            <h2 className="font-newsreader font-normal text-4xl leading-[1.1] md:text-[52px]">
              {flagship.title}
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-sand/80">
              {flagship.description}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              {(flagship.additionalLinks ?? []).map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    i === 0
                      ? "inline-flex h-[52px] items-center rounded bg-brass px-6 text-[15px] font-semibold text-navy transition-colors hover:bg-brass-dark"
                      : "inline-flex h-[52px] items-center rounded border border-sand/40 px-6 text-[15px] font-medium text-sand transition-colors hover:border-brass hover:text-brass"
                  }
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/bulk-orders"
                className="inline-flex h-[52px] items-center px-3 text-[15px] font-medium text-sand/80 underline underline-offset-4 transition-colors hover:text-brass"
              >
                Bulk orders for churches
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Essays ── */}
      <section className={`${container} py-16 md:py-24`}>
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 className={sectionHeading}>Start with these essays</h2>
          <Link
            href="/blog"
            className="flex items-center gap-2 py-3 text-[15px] font-medium transition-colors hover:text-bronze"
          >
            All essays <Arrow />
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {essays.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-3 border-t border-ink/30 pt-6"
            >
              <span className="text-[13px] text-ink-muted">
                {formatDate(post.date)} · {estimateReadTime(post.content)}
              </span>
              <span className="font-newsreader text-[27px] leading-[1.2] transition-colors group-hover:text-bronze">
                {post.title}
              </span>
              <span className="leading-relaxed text-ink-muted">{post.excerpt}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── More books ── */}
      <section className="bg-paper-deep">
        <div className={`${container} py-16 md:py-24`}>
          <h2 className={`${sectionHeading} mb-10`}>More books and guides</h2>
          <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
            {otherBooks.map((book) => (
              <a
                key={book.title}
                href={book.buyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-6"
              >
                <Image
                  src={book.coverImage}
                  alt={`${book.title}, cover`}
                  width={240}
                  height={384}
                  sizes="120px"
                  className="h-auto w-[120px] shrink-0 rounded-sm shadow-[0_12px_24px_rgba(13,19,34,0.25)]"
                />
                <span className="flex flex-col gap-2">
                  <span className="font-newsreader text-[23px] leading-[1.2] transition-colors group-hover:text-bronze">
                    {book.title}
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink-muted">
                    {book.hook}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-bronze">
                    {book.buyLabel ?? "Get the Book"} <Arrow />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── About and ventures ── */}
      <section
        className={`${container} grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20`}
      >
        <div className="flex flex-col items-start gap-6">
          <p className={`${eyebrow} text-bronze`}>About Mark</p>
          <p className="max-w-2xl font-newsreader text-2xl leading-[1.35] md:text-[32px]">
            I&apos;m an ordained pastor who writes books, builds businesses, runs
            very long distances, and tries to follow Jesus in a world that&apos;s
            changing faster than any of us expected.
          </p>
          <Link
            href="/about"
            className="flex items-center gap-2 py-3 text-[15px] font-medium transition-colors hover:text-bronze"
          >
            Read the full story <Arrow />
          </Link>
        </div>
        <div>
          <p className={`${eyebrow} mb-2 text-ink-muted`}>Ventures</p>
          <ul>
            {ventures.map((v) => (
              <li key={v.name} className="border-t border-ink/20">
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-4"
                >
                  <span className="text-[17px] font-semibold transition-colors group-hover:text-bronze">
                    {v.name}
                  </span>
                  <span className="text-[15px] text-ink-muted">{v.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Speaking and podcast ── */}
      <section className={`${container} grid gap-6 pb-16 md:grid-cols-2 md:pb-24`}>
        <div className="flex flex-col items-start gap-4 rounded border border-ink/15 bg-white p-8 md:p-10">
          <h2 className="font-newsreader font-normal text-3xl leading-[1.2]">
            Invite Mark to speak
          </h2>
          <p className="leading-relaxed text-ink-muted">
            Keynotes, podcasts, churches and workshops on faith in an age of AI,
            business as mission, and endurance and leadership.
          </p>
          <Link
            href="/speaking"
            className="mt-2 inline-flex h-12 items-center rounded bg-navy px-6 text-[15px] font-semibold text-paper transition-colors hover:bg-ink"
          >
            Request an appearance
          </Link>
        </div>
        <div className="flex flex-col items-start gap-4 rounded border border-ink/15 bg-white p-8 md:p-10">
          <h2 className="font-newsreader font-normal text-3xl leading-[1.2]">
            3 Verses a Day, the podcast
          </h2>
          <p className="leading-relaxed text-ink-muted">
            A complete 30-day devotional series. Three Bible verses, one
            reflection and a prayer in each short episode.
          </p>
          <Link
            href="/podcast"
            className="mt-2 inline-flex h-12 items-center rounded border border-ink/40 px-6 text-[15px] font-semibold transition-colors hover:border-navy hover:bg-navy hover:text-paper"
          >
            Listen from day one
          </Link>
        </div>
      </section>

      {/* ── Subscribe ── */}
      <section id="subscribe" className="scroll-mt-8 bg-navy text-sand">
        <div
          className={`${container} grid items-center gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-20`}
        >
          <div className="flex flex-col gap-3">
            <h2 className={sectionHeading}>Get new essays by email</h2>
            <p className="text-[17px] leading-relaxed text-sand/80">
              Essays on faith and AI. No spam, unsubscribe any time.
            </p>
          </div>
          <NewsletterSignup variant="compact" tone="navy" buttonLabel="Subscribe" />
        </div>
      </section>
    </div>
  );
}
