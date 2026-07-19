export type ResourceLink = {
  id: string;
  title: string;
  description: string;
  href: string;
  cta: string;
};

export const resourcesIntro = {
  kicker: "Resources",
  title: "Bay Area IEEE & engineering networks",
  description:
    "Connect with the broader Silicon Valley IEEE community — section events, consulting talks, scholarships, and the branch journal archive.",
};

export const resources: ResourceLink[] = [
  {
    id: "scv",
    title: "IEEE Santa Clara Valley Section",
    description:
      "The Stanford IEEE Student Branch is part of the IEEE Santa Clara Valley Section — one of the most active IEEE sections in the world.",
    href: "https://ieee-scv.org/",
    cta: "Visit IEEE-SCV Section",
  },
  {
    id: "egrid",
    title: "eGrid — Bay Area IEEE Events",
    description:
      "Aggregates IEEE chapter events across the Bay Area — talks, seminars, workshops, and networking.",
    href: "https://site.ieee.org/scv-egrid/",
    cta: "Browse eGrid",
  },
  {
    id: "cnsv",
    title: "IEEE-CNSV (Consultants' Network)",
    description:
      "Monthly presentations on consulting, entrepreneurship, and engineering topics — in-person and via Zoom.",
    href: "https://www.ieee-cnssv.org/",
    cta: "Visit CNSV",
  },
  {
    id: "svec",
    title: "Silicon Valley Engineering Council",
    description:
      "Represents engineering societies across Silicon Valley. Hosts Engineers Week and student scholarships.",
    href: "https://www.svec.org/",
    cta: "Visit SVEC",
  },
  {
    id: "ecj",
    title: "Electrical & Computer Journal (ECJ)",
    description:
      "Stanford IEEE's student-run journal — browse past issues and submission history.",
    href: "https://web.stanford.edu/group/ieee/ecj/",
    cta: "ECJ archive",
  },
];
