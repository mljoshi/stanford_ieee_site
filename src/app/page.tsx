import Link from "next/link";
import { Button } from "@/components/Button";
import { SmartImage } from "@/components/SmartImage";
import {
  featuredEventsData,
  hostedCompaniesData,
  pressLinksData,
} from "@/data/events";
import { SITE } from "@/data/site";

const pillars = [
  {
    title: "Industry & Research",
    body: "Talks from engineers building chips, systems, and ML infrastructure. Past speakers include Jensen Huang, Steve Wozniak, and Andy Bechtolsheim.",
  },
  {
    title: "Academics & Mentorship",
    body: "Guidance on EE & CS courses, research groups, graduate school, and hardware career paths.",
  },
  {
    title: "Community",
    body: "A few well-run events each quarter — small enough that everyone has a chance to connect meaningfully.",
  },
];

const stats = [
  { value: "22+", label: "Years active" },
  { value: "44+", label: "Events hosted" },
  { value: "22+", label: "Notable speakers" },
];

export default function HomePage() {
  const heroEvent = featuredEventsData[0];

  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={heroEvent.image}
            alt={heroEvent.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/70 to-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-8 md:pb-24 md:pt-28">
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            IEEE @ Stanford
          </p>
          <h1 className="animate-rise-delay-1 mt-4 max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[0.98] text-white md:text-7xl">
            Stanford IEEE
          </h1>
          <p className="animate-rise-delay-1 mt-3 max-w-xl text-xl text-white/85 md:text-2xl">
            Hardware, software, and systems.
          </p>
          <p className="animate-rise-delay-2 mt-5 max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
            A student community for people who care about circuits, chips,
            systems, and infrastructure.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <Button href="/events" className="bg-white text-ink hover:bg-fog">
              See events
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="border-white/30 bg-white/10 text-white hover:border-white/50 hover:bg-white/15 hover:text-white"
            >
              Get involved
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cardinal">
          What we do
        </p>
        <h2 className="mt-3 max-w-xl text-3xl text-ink md:text-4xl">
          Three things we care about.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-line pt-6">
              <h3 className="text-xl text-ink">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate md:text-[15px]">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper/60">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cardinal">
                Featured
              </p>
              <h2 className="mt-3 text-3xl text-ink md:text-4xl">
                Recent highlights
              </h2>
            </div>
            <Link
              href="/events"
              className="text-sm font-semibold text-cardinal hover:underline"
            >
              Full event archive →
            </Link>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredEventsData.slice(0, 6).map((event, i) => (
              <article
                key={event.id}
                className={`group ${i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div
                  className={`relative overflow-hidden bg-mist ${
                    i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <SmartImage
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes={
                      i === 0
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate">
                    {event.dateStr}
                  </p>
                  <h3 className="mt-2 text-xl text-ink">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {event.details}
                  </p>
                  {event.pressLink && (
                    <a
                      href={event.pressLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-sm font-medium text-cardinal hover:underline"
                    >
                      Press coverage →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cardinal">
              Since the early 2000s
            </p>
            <h2 className="mt-3 text-3xl text-ink md:text-4xl">
              Building Stanford&apos;s hardware community.
            </h2>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-[family-name:var(--font-display)] text-3xl text-cardinal md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
            Companies we&apos;ve hosted
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {hostedCompaniesData.map((company) => (
              <span
                key={company.name}
                className="font-[family-name:var(--font-display)] text-lg text-ink/80 md:text-xl"
              >
                {company.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {pressLinksData.length > 0 && (
        <section className="border-t border-line bg-ink text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              In the press
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {pressLinksData.map((press) => (
                <a
                  key={press.id}
                  href={press.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group border-t border-white/15 pt-5 transition hover:border-white/40"
                >
                  <p className="text-xs uppercase tracking-[0.14em] text-white/45">
                    {press.outlet} · {press.dateStr}
                  </p>
                  <p className="mt-3 text-xl leading-snug text-white group-hover:text-white/90">
                    {press.title}
                  </p>
                  <p className="mt-3 text-sm text-white/55 group-hover:text-white/75">
                    Read article →
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="relative overflow-hidden rounded-none border border-line bg-gradient-to-br from-fog via-paper to-mist px-6 py-12 md:px-12">
          <div className="pointer-events-none absolute inset-0 grid-atmosphere opacity-40" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl text-ink md:text-4xl">
              Join the branch.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Get event announcements, help run talks, or partner with us on
              recruiting and tech sessions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={SITE.mailingList} external>
                Join mailing list
              </Button>
              <Button href="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
