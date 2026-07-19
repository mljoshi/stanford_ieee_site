import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { PersonCard } from "@/components/PersonCard";
import { advisors, faculty, officers, pastLeadership } from "@/data/team";

export const metadata: Metadata = {
  title: "Team",
};

export default function TeamPage() {
  return (
    <>
      <PageIntro
        kicker="Team"
        title="2025–2026 Officers"
        description="The Stanford IEEE Student Branch is being rebuilt after the pandemic — meet the students, faculty, and industry advisors making it happen."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {officers.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper/60">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="text-2xl text-ink md:text-3xl">Faculty support</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="text-2xl text-ink md:text-3xl">Industry advisors</h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {advisors.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-fog/70">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="text-2xl text-ink md:text-3xl">Past leadership</h2>
          <p className="mt-3 max-w-2xl text-sm text-slate">
            Officers and chairs who shaped Stanford IEEE across two decades.
          </p>
          <div className="mt-10 space-y-8">
            {pastLeadership.map((year) => (
              <details
                key={year.id}
                className="group border border-line bg-paper/80 open:shadow-sm"
              >
                <summary className="cursor-pointer list-none px-5 py-4 marker:content-none">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cardinal">
                        {year.label}
                      </p>
                      <p className="mt-1 font-medium text-ink">{year.summary}</p>
                    </div>
                    <span className="text-slate transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <div className="border-t border-line px-5 py-4">
                  <ul className="space-y-1.5 text-sm text-slate">
                    {year.officers.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  {year.note && (
                    <p className="mt-4 text-sm italic leading-relaxed text-slate">
                      {year.note}
                    </p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
