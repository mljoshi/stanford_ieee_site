"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_ITEMS, SITE } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line/80 bg-paper/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/img/ieee.png"
            alt="IEEE"
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
            priority
          />
          <div className="leading-tight">
            <div className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-ink">
              {SITE.name}
            </div>
            <div className="text-[11px] uppercase tracking-[0.14em] text-slate/80">
              Student Branch
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-cardinal/10 font-semibold text-cardinal"
                    : "text-slate hover:bg-mist/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={SITE.mailingList}
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-md bg-cardinal px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-cardinal-deep"
          >
            Join
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper/80 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-ink transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-base text-ink hover:bg-mist"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={SITE.mailingList}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-md bg-cardinal px-3 py-3 text-center text-base font-semibold text-white"
            >
              Join mailing list
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
