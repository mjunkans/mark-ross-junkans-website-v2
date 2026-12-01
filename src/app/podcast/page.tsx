import type { Metadata } from "next";
import Link from "next/link";
import ScrollFade from "@/components/ScrollFade";
import { podcastMeta, getReleasedEpisodes } from "@/data/podcast";
import PodcastPlayer from "@/components/PodcastPlayer";

export const dynamic = "force-dynamic"; // Server-render on every request so new episodes appear immediately

export const metadata: Metadata = {
  title: "3 Verses a Day Podcast | Daily Christian Devotional by Mark Ross Junkans",
  description: podcastMeta.description,
  openGraph: {
    title: "3 Verses a Day — A Daily Christian Devotional Podcast",
    description: podcastMeta.description,
    url: "https://markrossjunkans.com/podcast",
    images: [
      {
        url: podcastMeta.coverImage,
        width: 3000,
        height: 3000,
        alt: "3 Verses a Day Podcast Cover",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "3 Verses a Day Podcast",
    description:
      "A daily Christian devotional podcast. Three Bible verses. One reflection. A prayer for your day. Five minutes with God.",
  },
  alternates: {
    canonical: "https://markrossjunkans.com/podcast",
    types: {
      "application/rss+xml": "https://markrossjunkans.com/podcast/feed.xml",
    },
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PodcastPage() {
  const episodes = getReleasedEpisodes();

  // Build PodcastSeries JSON-LD with episode list
  const podcastSeriesJsonLd = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: podcastMeta.title,
    description: podcastMeta.description,
    url: "https://markrossjunkans.com/podcast",
    author: {
      "@type": "Person",
      name: podcastMeta.author,
      url: "https://markrossjunkans.com",
    },
    image: `https://markrossjunkans.com${podcastMeta.coverImage}`,
    webFeed: podcastMeta.feedUrl,
    inLanguage: "en-US",
    genre: "Religion & Spirituality",
    episode: episodes.map((ep) => ({
      "@type": "PodcastEpisode",
      name: ep.title,
      description: ep.description,
      url: `https://markrossjunkans.com/podcast/${ep.slug}`,
      datePublished: ep.date,
      timeRequired: `PT${Math.floor(ep.durationSeconds / 60)}M${ep.durationSeconds % 60}S`,
      ...(ep.day > 0 && {
        episodeNumber: ep.day,
        partOfSeason: {
          "@type": "PodcastSeason",
          seasonNumber: ep.season,
        },
      }),
    })),
  };

  return (
    <>
      {/* Hero */}
      <section className="py-14 md:py-20 bg-paper-deep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ScrollFade>
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Cover Art */}
              <div className="flex-shrink-0 w-64 md:w-80">
                <img
                  src={podcastMeta.coverImage}
                  alt="3 Verses a Day Podcast Cover"
                  className="w-full h-auto rounded-lg shadow-2xl shadow-ink/20 border border-line"
                />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left">
                <p className="text-bronze text-xs font-semibold tracking-[0.15em] uppercase mb-4">
                  Podcast
                </p>
                <h1 className="font-newsreader text-4xl md:text-5xl text-ink font-medium mb-6">
                  3 Verses a Day
                </h1>
                <p className="text-ink-muted text-lg leading-relaxed mb-6">
                  A daily Christian devotional podcast. Three Bible verses. One
                  reflection. A prayer for your day. Each 5-minute episode draws
                  from the devotional book series by Mark Ross Junkans — one
                  Psalm, one Old Testament verse, and one New Testament verse to
                  anchor your morning.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <a
                    href={podcastMeta.amazonVol1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-bronze/10 border border-bronze/30 text-bronze hover:bg-bronze/20 text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
                  >
                    📖 Get Volume 1 on Amazon
                  </a>
                  <a
                    href={podcastMeta.amazonVol2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-bronze/10 border border-bronze/30 text-bronze hover:bg-bronze/20 text-xs font-semibold tracking-[0.08em] uppercase transition-colors"
                  >
                    📖 Get Volume 2 on Amazon
                  </a>
                </div>
              </div>
            </div>
          </ScrollFade>
        </div>
      </section>

      <div className="gold-line" />

      {/* Subscribe Links */}
      <section className="py-8 bg-paper">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollFade>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
              <span className="text-ink-muted text-xs font-semibold tracking-[0.1em] uppercase">
                Subscribe
              </span>
              <a
                href="https://markrossjunkans.com/podcast/feed.xml"
                className="inline-flex items-center gap-2 px-4 py-2 border border-line text-ink-muted hover:border-bronze hover:text-bronze text-xs font-medium tracking-[0.08em] uppercase transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1Z" />
                </svg>
                RSS Feed
              </a>
              <a
                href="https://podcasts.apple.com/us/podcast/3-verses-a-day/id1887331118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-line text-ink-muted hover:border-bronze hover:text-bronze text-xs font-medium tracking-[0.08em] uppercase transition-colors"
              >
                Apple Podcasts
              </a>
              <a
                href="https://open.spotify.com/show/6tHwx7sBIwyrlFmhqDliti"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-line text-ink-muted hover:border-bronze hover:text-bronze text-xs font-medium tracking-[0.08em] uppercase transition-colors"
              >
                Spotify
              </a>
            </div>
          </ScrollFade>
        </div>
      </section>

      {/* Episodes */}
      <section className="py-12 md:py-16 bg-paper-deep">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            {episodes.map((episode, i) => (
              <ScrollFade key={episode.slug} delay={i * 80}>
                <article className="border border-line hover:border-bronze/30 transition-colors p-6 md:p-8">
                  {/* Episode header */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    {episode.day > 0 && episode.season > 0 && (
                      <span className="px-3 py-1 bg-bronze/10 text-bronze text-xs font-semibold tracking-[0.1em] uppercase border border-bronze/20">
                        Season {episode.season}
                      </span>
                    )}
                    <span className="text-ink-muted text-xs">
                      {formatDate(episode.date)}
                    </span>
                    <span className="text-ink-muted">·</span>
                    <span className="text-ink-muted text-xs">
                      {episode.duration}
                    </span>
                  </div>

                  {/* Title — link to episode page */}
                  <h2 className="font-newsreader text-xl md:text-2xl text-ink font-medium mb-2">
                    <Link
                      href={`/podcast/${episode.slug}`}
                      className="hover:text-bronze transition-colors"
                    >
                      {episode.title}
                    </Link>
                  </h2>

                  {/* Scripture references */}
                  {episode.day > 0 && (
                    <p className="text-bronze text-sm mb-3 italic">
                      {[episode.psalmRef, episode.otRef, episode.ntRef]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}

                  {/* Description (truncated for listing) */}
                  <p className="text-ink-muted text-sm leading-relaxed mb-3">
                    {episode.description.length > 250
                      ? episode.description.slice(0, 247) + "..."
                      : episode.description}
                  </p>

                  {/* Read full transcript link */}
                  <Link
                    href={`/podcast/${episode.slug}`}
                    className="text-bronze hover:text-bronze text-xs font-semibold tracking-[0.08em] uppercase transition-colors mb-5 inline-block"
                  >
                    Read Full Transcript →
                  </Link>

                  {/* Audio Player */}
                  <PodcastPlayer
                    src={`/podcast/audio/${episode.audioFile}`}
                    title={episode.title}
                  />
                </article>
              </ScrollFade>
            ))}
          </div>
        </div>
      </section>

      {/* About the Podcast */}
      <section className="py-12 md:py-16 bg-paper">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <ScrollFade>
            <h2 className="font-newsreader text-2xl md:text-3xl text-ink font-medium mb-6">
              About This Podcast
            </h2>
            <p className="text-ink-muted leading-relaxed max-w-2xl mx-auto mb-4">
              3 Verses a Day is a daily Christian devotional podcast and the
              audio companion to the devotional book series by Mark Ross Junkans.
              Each episode reads three Bible verses — one Psalm, one from the Old
              Testament, and one from the New Testament — followed by a short
              reflection, a prayer, and a practical application for your day.
            </p>
            <p className="text-ink-muted leading-relaxed max-w-2xl mx-auto mb-6">
              Season 1 follows{" "}
              <em className="text-ink/80">
                3 Verses a Day: A 30-Day Devotional
              </em>
              . Season 2 follows{" "}
              <em className="text-ink/80">
                3 Verses a Day: Trust in God
              </em>
              . Five minutes of morning devotional. Three Scripture readings. One
              God who is always faithful.
            </p>

            {/* Book CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a
                href={podcastMeta.amazonVol1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-bronze/40 text-bronze hover:bg-bronze/10 text-sm font-medium tracking-[0.05em] transition-colors"
              >
                Volume 1: A 30-Day Devotional →
              </a>
              <a
                href={podcastMeta.amazonVol2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-bronze/40 text-bronze hover:bg-bronze/10 text-sm font-medium tracking-[0.05em] transition-colors"
              >
                Volume 2: Trust in God →
              </a>
              <a
                href={podcastMeta.amazonVol3}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-bronze/40 text-bronze hover:bg-bronze/10 text-sm font-medium tracking-[0.05em] transition-colors"
              >
                Volume 3: Peace in the Storm →
              </a>
            </div>

            <p className="text-ink-muted text-sm italic mt-8">
              &ldquo;Your word is a lamp to my feet and a light to my
              path.&rdquo; &mdash; Psalm 119:105
            </p>
          </ScrollFade>
        </div>
      </section>

      {/* PodcastSeries + Episodes Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(podcastSeriesJsonLd),
        }}
      />
    </>
  );
}
