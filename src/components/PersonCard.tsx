import type { Person } from "@/data/team";
import { SmartImage } from "@/components/SmartImage";

export function PersonCard({ person }: { person: Person }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        <SmartImage
          src={person.image}
          alt={person.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="pt-4">
        <h3 className="text-lg font-semibold tracking-tight text-ink">
          {person.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-cardinal">{person.role}</p>
        {person.detail && (
          <p className="mt-1 text-sm text-slate">{person.detail}</p>
        )}
        {person.linkedIn && (
          <a
            href={person.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm text-slate underline-offset-4 hover:text-cardinal hover:underline"
          >
            LinkedIn →
          </a>
        )}
      </div>
    </article>
  );
}
