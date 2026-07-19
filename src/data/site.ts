export type NavItem = {
  href: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
  { href: "/chapters", label: "Chapters" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export const SITE = {
  name: "Stanford IEEE",
  fullName: "Stanford IEEE Student Branch",
  email: "ieee@ee.stanford.edu",
  mailingList: "https://forms.gle/bCdLGNa4bYvpxj3f7",
  lumaCalendar: "https://luma.com/calendar/cal-LO8vEyiS1bADtaM",
  linkedIn: "https://www.linkedin.com/company/stanford-ieee",
  partnershipForm: "https://forms.gle/bCdLGNa4bYvpxj3f7",
};
