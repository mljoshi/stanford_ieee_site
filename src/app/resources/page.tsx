import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { resources, resourcesIntro } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources",
};

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        kicker={resourcesIntro.kicker}
        title={resourcesIntro.title}
        description={resourcesIntro.description}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="space-y-0">
          {resources.map((resource, index) => (
            <article
              key={resource.id}
              className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_auto] md:items-end"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-2xl text-ink">{resource.title}</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">
                  {resource.description}
                </p>
              </div>
              <a
                href={resource.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-sm font-semibold text-cardinal hover:underline"
              >
                {resource.cta} →
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
