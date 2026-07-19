import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SmartImage } from "@/components/SmartImage";
import { Button } from "@/components/Button";
import {
  eventsArchiveData,
  getRecentEvents,
  getUpcomingEvents,
  pastHighlightData,
} from "@/data/events";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Events",
};

export default function EventsPage() {
  const upcoming = getUpcomingEvents();
  const recent = getRecentEvents();

  return (
    <>
      <PageIntro
        kicker="Events"
        title="Talks, firesides, and community."
        description="Browse upcoming sessions on Luma, catch up on this year's highlights, and dig into the long archive of Stanford IEEE programming."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="flex flex-col gap-4 border border-line bg-paper/70 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl text-ink">Live calendar</h2>
            <p className="mt-1 text-sm text-slate">
              RSVP and browse the latest schedule on Luma.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={SITE.lumaCalendar} external>
              Open Luma calendar
            </Button>
            <Button href={SITE.mailingList} variant="secondary" external>
              Mailing list
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <h2 className="text-2xl text-ink md:text-3xl">Upcoming</h2>
        <div className="mt-8 space-y-6">
          {upcoming.length === 0 ? (
            <p className="text-slate">
              No dated upcoming events right now — join the mailing list for
              spring announcements.
            </p>
          ) : (
            upcoming.map((event) => (
              <article
                key={event.id}
                className="grid gap-6 border-t border-line py-8 md:grid-cols-[180px_1fr]"
              >
                <div>
                  <p className="text-sm font-medium text-cardinal">
                    {event.shortDateStr ?? event.dateStr}
                  </p>
                  <p className="mt-1 text-xs text-slate">{event.longDateStr}</p>
                </div>
                <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
                  <div>
                    <h3 className="text-xl text-ink">{event.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {event.details}
                    </p>
                    {event.longDetails.slice(1).map((p) => (
                      <p
                        key={p.slice(0, 40)}
                        className="mt-2 text-sm leading-relaxed text-slate"
                      >
                        {p}
                      </p>
                    ))}
                    {event.links && event.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-4">
                        {event.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm font-medium text-cardinal hover:underline"
                          >
                            {link.label} →
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                  {event.image && (
                    <div className="relative h-36 w-full overflow-hidden bg-mist md:h-28 md:w-44">
                      <SmartImage
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="border-y border-line bg-paper/50">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="text-2xl text-ink md:text-3xl">Recent events</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((event) => (
              <article key={event.id}>
                {event.image ? (
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-mist">
                    <SmartImage
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="mb-4 flex aspect-[4/3] items-end bg-gradient-to-br from-mist to-line/60 p-4">
                    <p className="font-[family-name:var(--font-display)] text-2xl text-ink/30">
                      IEEE
                    </p>
                  </div>
                )}
                <p className="text-xs uppercase tracking-[0.14em] text-slate">
                  {event.dateStr}
                </p>
                <h3 className="mt-2 text-lg text-ink">{event.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {event.details}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="text-2xl text-ink md:text-3xl">Historic highlights</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate">
          A sampling of speakers and sessions from earlier Stanford IEEE years.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {pastHighlightData.map((item) => (
            <div key={item.id} className="border-t border-line pt-5">
              <p className="text-xs uppercase tracking-[0.14em] text-cardinal">
                {item.dateStr}
              </p>
              <h3 className="mt-2 text-lg text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-slate">{item.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-fog/80">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="text-2xl text-ink md:text-3xl">Event archive</h2>
          <div className="mt-10 space-y-10">
            {eventsArchiveData.map((year) => (
              <div key={year.id}>
                <h3 className="text-lg font-semibold text-cardinal">
                  {year.label}
                </h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {year.events.map((event) => (
                    <li
                      key={event}
                      className="border-l-2 border-line pl-3 text-sm text-slate"
                    >
                      {event}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
