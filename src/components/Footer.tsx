import Link from "next/link";
import { NAV_ITEMS, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
            {SITE.fullName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
            A student community for circuits, chips, systems, and infrastructure
            at Stanford.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Connect
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.mailingList}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Mailing list
              </a>
            </li>
            <li>
              <a
                href={SITE.lumaCalendar}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Luma calendar
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Stanford IEEE Student Branch</p>
          <p>Part of IEEE Santa Clara Valley Section</p>
        </div>
      </div>
    </footer>
  );
}
