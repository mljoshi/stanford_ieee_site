import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/Button";
import {
  branchCalendarUrl,
  chapters,
  chaptersPageMeta,
} from "@/data/chapters";

export const metadata: Metadata = {
  title: "Chapters",
};

export default function ChaptersPage() {
  return (
    <>
      <PageIntro
        kicker={chaptersPageMeta.kicker}
        title={chaptersPageMeta.title}
        description={chaptersPageMeta.description}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <p className="max-w-3xl text-sm leading-relaxed text-slate">
          For all upcoming branch events, see our{" "}
          <a
            href={branchCalendarUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-cardinal hover:underline"
          >
            Luma calendar
          </a>{" "}
          and the{" "}
          <Link href="/events" className="font-medium text-cardinal hover:underline">
            Events page
          </Link>
          . For Bay Area chapter talks across the section, see{" "}
          <Link
            href="/resources"
            className="font-medium text-cardinal hover:underline"
          >
            Resources
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <div className="space-y-10">
          {chapters.map((chapter) => (
            <article
              key={chapter.id}
              id={chapter.id}
              className="border-t border-line pt-10"
            >
              <h2 className="text-2xl text-ink md:text-3xl">
                {chapter.summaryTitle}
              </h2>
              <div className="mt-5 max-w-3xl space-y-4">
                {chapter.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)} className="text-[15px] leading-relaxed text-slate">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {chapter.chapterPage && (
                  <Button href={chapter.chapterPage.path}>
                    {chapter.chapterPage.label}
                  </Button>
                )}
                {chapter.links.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    variant="secondary"
                    external
                  >
                    {link.label}
                  </Button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
