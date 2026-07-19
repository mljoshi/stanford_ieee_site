import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/Button";
import { chapters } from "@/data/chapters";
import { SITE } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const chapter = chapters.find((c) => c.id === slug);
  return {
    title: chapter?.summaryTitle ?? "Chapter",
  };
}

export default async function ChapterDetailPage({ params }: Props) {
  const { slug } = await params;
  const chapter = chapters.find((c) => c.id === slug);
  if (!chapter) notFound();

  return (
    <>
      <PageIntro
        kicker="Student Branch Chapter"
        title={chapter.summaryTitle}
        description={chapter.paragraphs[0]}
      />

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="max-w-3xl space-y-4">
          {chapter.paragraphs.slice(1).map((p) => (
            <p key={p.slice(0, 40)} className="text-[15px] leading-relaxed text-slate">
              {p}
            </p>
          ))}
          <p className="text-[15px] leading-relaxed text-slate">
            Want to get involved with this chapter? Email the branch or join the
            mailing list — officers will follow up with meeting details and how
            to help.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={`mailto:${SITE.email}`} external>
            Contact the branch
          </Button>
          <Button href={SITE.mailingList} variant="secondary" external>
            Join mailing list
          </Button>
          {chapter.links.map((link) => (
            <Button
              key={link.href}
              href={link.href}
              variant="ghost"
              external
            >
              {link.label} →
            </Button>
          ))}
        </div>

        <p className="mt-12 text-sm text-slate">
          <Link href="/chapters" className="font-medium text-cardinal hover:underline">
            ← All chapters
          </Link>
        </p>
      </section>
    </>
  );
}
