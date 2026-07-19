export type ChapterLink = {
  label: string;
  href: string;
};

export type ChapterEntry = {
  id: string;
  summaryTitle: string;
  badge?: string;
  paragraphs: string[];
  links: ChapterLink[];
  chapterPage?: { path: string; label: string };
};

export const chaptersPageMeta = {
  kicker: "Chapters",
  title: "IEEE Technical Chapters @ Stanford",
  description:
    "IEEE technical societies (MTT-S, PES, EDS, and many others) span every corner of electrical and computer engineering. A Student Branch Chapter (SBC) is a subgroup of the Stanford IEEE Student Branch aligned with one of those societies. Each subgroup often has its own officers, meetings, and society-specific opportunities.",
};

export const branchCalendarUrl =
  "https://luma.com/calendar/cal-LO8vEyiS1bADtaM";

export const chapters: ChapterEntry[] = [
  {
    id: "mtt-s",
    summaryTitle: "MTT-S — Microwave Theory & Technology",
    paragraphs: [
      "RF and microwave engineering, antennas, wireless systems, and related hardware—often tied to conferences such as IMS and RFIC.",
      "The Stanford MTT-S student branch chapter runs talks, workshops, and networking on campus. Officers, mailing list, and how to get involved are on the chapter page.",
    ],
    links: [
      { label: "IEEE MTT-S", href: "https://mtt.org/" },
      { label: "Student & chapter info", href: "https://mtt.org/chapters-main/" },
    ],
    chapterPage: { path: "/chapters/mtt-s", label: "Stanford MTT-S chapter page" },
  },
  {
    id: "pes",
    summaryTitle: "PES — Power & Energy",
    paragraphs: [
      "Power systems, energy conversion, grid modernization, and power electronics, aligned with IEEE Power & Energy Society activities and standards work.",
      "The Stanford PES student branch chapter runs talks, workshops, and networking on campus. Officers, interest form, and how to get involved are on the chapter page.",
    ],
    links: [
      { label: "IEEE PES", href: "https://www.ieee-pes.org/" },
      {
        label: "IEEE societies overview",
        href: "https://www.ieee.org/communities/societies/index.html",
      },
    ],
    chapterPage: { path: "/chapters/pes", label: "Stanford PES chapter page" },
  },
  {
    id: "eds",
    summaryTitle: "EDS — Electron Devices",
    paragraphs: [
      "Semiconductor devices, solid-state electronics, and micro/nano fabrication, central to device physics, IC process, and hardware research on campus.",
      "The Stanford EDS student branch chapter runs talks, workshops, and networking on campus. Officers, interest form, and how to get involved are on the chapter page.",
    ],
    links: [
      { label: "IEEE EDS", href: "https://eds.ieee.org/" },
      { label: "About EDS", href: "https://eds.ieee.org/about-eds" },
    ],
    chapterPage: { path: "/chapters/eds", label: "Stanford EDS chapter page" },
  },
];
