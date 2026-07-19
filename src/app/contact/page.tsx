import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/Button";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

const audiences = [
  {
    title: "For students",
    body: "Join the mailing list for event announcements, or reach out to get involved. Interested in helping with events, logistics, or outreach? Send a short message and we'll follow up with next steps.",
    actions: [
      { label: "Join mailing list", href: SITE.mailingList, external: true },
      { label: "Email the branch", href: `mailto:${SITE.email}`, external: true },
    ],
  },
  {
    title: "For alumni",
    body: "Stay connected — reunions, speaker opportunities, and mentoring current students. Email us to be added to the alumni list while we update the signup form.",
    actions: [
      {
        label: "Email for alumni list",
        href: `mailto:${SITE.email}?subject=Alumni%20list`,
        external: true,
      },
      { label: "LinkedIn", href: SITE.linkedIn, external: true },
    ],
  },
  {
    title: "For partners",
    body: "We're looking for speakers and partners in semiconductors, photonics, compute systems, networking, and AI hardware. Happy to coordinate tech talks, recruiting visits, and collaborations.",
    actions: [
      {
        label: "Partnership interest",
        href: SITE.partnershipForm,
        external: true,
      },
      {
        label: "Email ieee@ee.stanford.edu",
        href: `mailto:${SITE.email}?subject=Partnership`,
        external: true,
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Get in touch with the branch."
        description="Whether you're a student, alum, faculty member, or industry partner, we'd love to hear from you."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          {audiences.map((block) => (
            <div key={block.title} className="border-t border-line pt-6">
              <h2 className="text-xl text-ink">{block.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                {block.body}
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {block.actions.map((action) => (
                  <Button
                    key={action.label}
                    href={action.href}
                    variant="secondary"
                    external={action.external}
                    className="justify-start"
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border border-line bg-gradient-to-br from-paper to-mist px-6 py-10 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cardinal">
            Direct
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-3 block font-[family-name:var(--font-display)] text-3xl text-ink hover:text-cardinal md:text-4xl"
          >
            {SITE.email}
          </a>
          <p className="mt-4 max-w-xl text-sm text-slate">
            Prefer calendar browsing? Check the{" "}
            <a
              href={SITE.lumaCalendar}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-cardinal hover:underline"
            >
              Luma calendar
            </a>{" "}
            for upcoming events.
          </p>
        </div>
      </section>
    </>
  );
}
