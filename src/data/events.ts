export type HostedCompany = {
  name: string;
  style: string;
};

export type PressLink = {
  id: number;
  outlet: string;
  title: string;
  href: string;
  dateStr: string;
};

export type FeaturedEvent = {
  id: number;
  title: string;
  dateStr: string;
  details: string;
  image: string;
  placeholderLabel?: string;
  pressLink?: string;
};

export type EventLink = {
  label: string;
  href: string;
};

export type UpcomingEvent = {
  id: number;
  date: string | null;
  title: string;
  shortDateStr?: string;
  dateStr: string;
  details: string;
  image?: string;
  longDateStr: string;
  longDetails: string[];
  links?: EventLink[];
};

export type PastHighlight = {
  id: number;
  dateStr: string;
  title: string;
  details: string;
};

export type ArchiveYear = {
  id: string;
  label: string;
  events: string[];
};

export const hostedCompaniesData: HostedCompany[] = [
  { name: "Apple", style: "apple" },
  { name: "NVIDIA", style: "nvidia" },
  { name: "OpenAI", style: "openai" },
  { name: "Samsung", style: "samsung" },
  { name: "Cerebras", style: "cerebras" },
  { name: "HP", style: "hp" },
  { name: "Espressif", style: "espressif" },
  { name: "Google", style: "google" },
  { name: "Meta", style: "meta" },
  { name: "Intel", style: "intel" },
  { name: "NetApp", style: "netapp" },
];

export const pressLinksData: PressLink[] = [
  {
    id: 1,
    outlet: "Stanford Daily",
    title: "Wozniak urges students to pursue technology",
    href: "https://stanforddaily.com/2026/02/05/wozniak-urges-to-pursue-technology/",
    dateStr: "Feb 5, 2026",
  },
  {
    id: 2,
    outlet: "Stanford Daily",
    title: "Clara Shih urges students to embrace failure, stay authentic",
    href: "https://stanforddaily.com/2026/05/01/former-salesforce-ai-ceo-clara-shih-04-m-s-05-urges-students-to-embrace-failure-stay-authentic/",
    dateStr: "May 1, 2026",
  },
];

export const featuredEventsData: FeaturedEvent[] = [
  {
    id: 3,
    title: "IEEE x Wozniak",
    dateStr: "Feb 2, 2026",
    details: "Fireside chat with Apple co-founder Steve Wozniak.",
    image: "/img/events/woz/woz.JPG",
    placeholderLabel: "Steve Wozniak",
    pressLink:
      "https://stanforddaily.com/2026/02/05/wozniak-urges-to-pursue-technology/",
  },
  {
    id: 4,
    title: "IEEE x Bechtolsheim",
    dateStr: "Feb 23, 2026",
    details:
      "Fireside with Sun Microsystems & Arista co-founder Andy Bechtolsheim.",
    image: "/img/events/bechtolsheim/bechtolsheim.JPG",
    placeholderLabel: "Andy Bechtolsheim",
  },
  {
    id: 8,
    title: "OpenAI Hardware x IEEE",
    dateStr: "Apr 15, 2026",
    details: "Fireside chat with Richard Ho, Head of Hardware at OpenAI.",
    image: "/img/events/openai/richard.jpg",
  },
  {
    id: 5,
    title: "Espressif Systems",
    dateStr: "Feb 25, 2026",
    details: "ESP32, IoT & embedded systems with the team behind ESP32.",
    image: "/img/events/espressif/espressif.jpg",
  },
  {
    id: 6,
    title: "IEEE x Engelhardt",
    dateStr: "Mar 2, 2026",
    details: "Creator of QSpice and LTSpice on analog circuit simulation.",
    image: "/img/events/engelhardt/mike.jfif",
  },
  {
    id: 7,
    title: "Silimate x IEEE",
    dateStr: "Mar 9, 2026",
    details: "AI copilot for chip designers — YC-backed founders from Stanford.",
    image: "/img/events/silimate/silimate.jfif",
  },
];

export const upcomingEventsRaw: UpcomingEvent[] = [
  {
    id: 1,
    date: null,
    title: "Upcoming Stanford IEEE Events",
    dateStr: "2025–2026",
    details:
      "Our spring quarter schedule will be announced soon. Join the mailing list to stay updated!",
    longDateStr: "2025–2026",
    longDetails: [
      "Our spring quarter schedule will be announced soon. Join the mailing list to stay updated! Browse upcoming events on our Luma calendar.",
    ],
    links: [
      { label: "Mailing list", href: "https://forms.gle/bCdLGNa4bYvpxj3f7" },
      {
        label: "Luma calendar",
        href: "https://luma.com/calendar/cal-LO8vEyiS1bADtaM",
      },
    ],
  },
  {
    id: 2,
    date: "2026-01-08T19:00:00",
    title: "2026 Impact of AI on Consumer Technology Products",
    shortDateStr: "1/8/26",
    dateStr: "Thursday, 1/8 @ 7:00 PM",
    details:
      "An interactive panel on AI in consumer tech, featuring speakers from Samsung, Voler Systems, OpenTechWorks, and more.",
    longDateStr: "Jan 8, 2026 · Panel starts 7:00 PM PST",
    longDetails: [
      "Interactive panel + networking on AI in consumer tech (smart health, ecosystems).",
      "Speakers: Praveen Raja (Samsung VP, Head of Digital Health), Miguel Adao (Voler Systems President & CEO), Adam Drobot (OpenTechWorks Board Chairman), Paolo Bonato (Spaulding Rehab Motion Analysis Lab Director), Michael Condry (prev. Intel Client Division CTO), moderated by Stuart Lipoff.",
    ],
    links: [
      { label: "Event site", href: "https://attend.ieee.org/consumer-ai/" },
    ],
  },
  {
    id: 3,
    date: "2026-02-02T17:00:00",
    title: "IEEE x Wozniak",
    shortDateStr: "2/2/26",
    dateStr: "Monday, 2/2 @ 5:00 PM",
    details:
      "A remarkable fireside chat with Steve Wozniak, Apple co-founder and visionary technologist!",
    image: "/img/events/woz/woz.JPG",
    longDateStr: "Monday, Feb 2, 2026 · 5:00 PM PST",
    longDetails: [
      "A remarkable fireside chat with Steve Wozniak, Apple co-founder and visionary technologist!",
    ],
    links: [
      {
        label: "Stanford Daily coverage",
        href: "https://stanforddaily.com/2026/02/05/wozniak-urges-to-pursue-technology/",
      },
    ],
  },
  {
    id: 4,
    date: "2026-02-23T17:00:00",
    title: "IEEE x Bechtolsheim",
    shortDateStr: "2/23/26",
    dateStr: "Monday, 2/23 @ 5:00 PM",
    details:
      "We welcomed Andy Bechtolsheim, co-founder of Sun Microsystems and Arista Networks!",
    image: "/img/events/bechtolsheim/bechtolsheim.JPG",
    longDateStr: "Monday, Feb 23, 2026 · 5:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted Andy Bechtolsheim, co-founder of Sun Microsystems and Arista Networks, who is one of Silicon Valley's most legendary angel investors and the person who wrote the first check to Google.",
    ],
  },
  {
    id: 5,
    date: "2026-02-25T17:30:00",
    title: "Espressif Systems: ESP32, IoT & Embedded",
    shortDateStr: "2/25/26",
    dateStr: "Wednesday, 2/25 @ 5:30 PM",
    details:
      "We hosted Espressif Systems—the team behind ESP32. They covered IoT/embedded products, recruitment, and Q&A.",
    image: "/img/events/espressif/espressif.jpg",
    longDateStr: "Wednesday, Feb 25, 2026 · 5:30 PM PST",
    longDetails: [
      "IEEE Stanford hosted Espressif Systems, the company behind the ESP32 family of Wi-Fi/BLE microcontrollers widely used in robotics, IoT, and embedded systems.",
      "The session covered a company introduction, product and solutions overview, recruitment opportunities, and an open Q&A.",
    ],
  },
  {
    id: 6,
    date: "2026-03-02T17:00:00",
    title: "IEEE x Engelhardt",
    shortDateStr: "3/2/26",
    dateStr: "Monday, 3/2 @ 5:00 PM",
    details:
      "We hosted Mike Engelhardt—creator of QSpice and LTSpice, the universal analog circuit simulators.",
    image: "/img/events/engelhardt/mike.jfif",
    longDateStr: "Monday, Mar 2, 2026 · 5:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted Mike Engelhardt, the creator of QSpice and LTSpice, the universal analog electronic circuit simulators every EE is familiar with.",
    ],
  },
  {
    id: 7,
    date: "2026-03-09T17:00:00",
    title: "Silimate x IEEE",
    shortDateStr: "3/9/26",
    dateStr: "Monday, 3/9 @ 5:00 PM",
    details:
      "We hosted Silimate—the AI copilot for chip designers. YC-backed founders designing chips 40x faster.",
    image: "/img/events/silimate/silimate.jfif",
    longDateStr: "Monday, Mar 9, 2026 · 5:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted Silimate, the AI copilot for chip designers, with agentic workflows and AI-native core tools.",
      "Founded in 2023 and backed by Y Combinator, Silimate raised a multi-million dollar seed round in 2023 and reached profitability within 2 years. The team is largely from Stanford, with people joining from NVIDIA and Apple, and is fully in-person in Mountain View, CA.",
      "Speakers: Ann Wu (co-founder & CEO) designed several generations of chips at Apple, helped manage AI chip programs at Meta, and led product strategy at Celestial AI (acquired by Marvell). She earned a BS in Electrical Engineering (minor in CS) from UIUC and an MS in Electrical Engineering from Stanford.",
      "Akash Levy (co-founder & CTO) has taped out multiple chips, published 14 papers on circuit design, and holds 2 patents in the Electronic Design Automation (EDA) field. His technical expertise spans EDA, AI, and cloud through his time at NVIDIA, AWS, and Synopsys. He earned a BS in Electrical Engineering (minor in Physics/CS) from Princeton and a PhD in Electrical Engineering from Stanford.",
    ],
  },
  {
    id: 8,
    date: "2026-04-15T17:00:00",
    title: "OpenAI Hardware x IEEE",
    shortDateStr: "4/15/26",
    dateStr: "Wednesday, 4/15 @ 5:00 PM",
    details: "We hosted a fireside chat with Richard Ho, Head of Hardware at OpenAI.",
    image: "/img/events/openai/richard.jpg",
    longDateStr: "Wednesday, Apr 15, 2026 · 5:00–6:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted a fireside chat with Richard Ho, Head of Hardware at OpenAI.",
    ],
  },
  {
    id: 9,
    date: "2026-04-22T17:00:00",
    title: "Trackonomy Systems x IEEE",
    shortDateStr: "4/22/26",
    dateStr: "Wednesday, 4/22 @ 5:00 PM",
    details:
      "We hosted a tech talk and recruiting session with Trackonomy Systems and CEO Dr. Erik Volkerink.",
    longDateStr: "Wednesday, Apr 22, 2026 · 5:00–6:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted Trackonomy for a tech talk and recruiting session on IoT and embedded systems, with CEO Dr. Erik Volkerink (former CTO of Flex, Stanford EE PhD) and members of their engineering and recruiting teams.",
    ],
  },
  {
    id: 10,
    date: "2026-04-29T17:00:00",
    title: "Shih x IEEE/Cap&Gown",
    shortDateStr: "4/29/26",
    dateStr: "Wednesday, 4/29 @ 5:00 PM",
    details:
      "We hosted a fireside with Clara Shih (Meta Business AI, Salesforce AI, Hearsay), co-hosted with Cap & Gown.",
    longDateStr: "Wednesday, Apr 29, 2026 · 5:00–6:00 PM PST",
    longDetails: [
      "IEEE Stanford and Cap & Gown hosted Clara Shih (Stanford CS co-term '04, MS '05) for a fireside on her path through Google, Hearsay, Salesforce AI, and Meta Business AI, and on careers in an AI-heavy hiring market.",
    ],
    links: [
      {
        label: "Stanford Daily coverage",
        href: "https://stanforddaily.com/2026/05/01/former-salesforce-ai-ceo-clara-shih-04-m-s-05-urges-students-to-embrace-failure-stay-authentic/",
      },
    ],
  },
  {
    id: 11,
    date: "2026-05-07T17:00:00",
    title: "NetApp CEO x IEEE",
    shortDateStr: "5/7/26",
    dateStr: "Thursday, 5/7 @ 5:00 PM",
    details: "We hosted a fireside chat with NetApp CEO George Kurian.",
    longDateStr: "Thursday, May 7, 2026 · 5:00–6:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted a fireside chat with George Kurian, CEO of NetApp.",
    ],
  },
  {
    id: 12,
    date: "2026-05-18T17:00:00",
    title: "Cerebras CEO/CTO x IEEE",
    shortDateStr: "5/18/26",
    dateStr: "Monday, 5/18 @ 5:00 PM",
    details: "We hosted a fireside with Cerebras founders Andrew Feldman and Sean Lie.",
    longDateStr: "Monday, May 18, 2026 · 5:00–6:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted a fireside chat with Andrew Feldman (CEO) and Sean Lie (CTO), founders of Cerebras.",
    ],
  },
  {
    id: 13,
    date: "2026-04-29T11:00:00",
    title: "Samsung x IEEE EDS/MTTS",
    shortDateStr: "4/29/26",
    dateStr: "Wednesday, 4/29 @ 11:00 AM",
    details:
      "We hosted a small lunch with Samsung semiconductor and device-solutions leaders for students in semiconductors, memory, and RF/LSI.",
    longDateStr: "Wednesday, Apr 29, 2026 · 11:00 AM–12:00 PM PST",
    longDetails: [
      "IEEE Stanford hosted a small-group lunch for students focused on semiconductors, memory, and RF/LSI with Dr. Kee-Bong Song (SVP, System LSI Research, Samsung Device Solutions Research America), Dr. Joonhoi Hur (CVP, Advanced Circuits and Systems Lab, Samsung Electronics), Dr. Kwang Hun Kim (Sr. Director, Samsung Semiconductor; visiting scholar), and Dr. Hamid Rategh (Sr. Director, Samsung Semiconductor Innovation Center).",
    ],
  },
  {
    id: 14,
    date: "2026-05-12T16:30:00",
    title: "HP x IEEE",
    shortDateStr: "5/12/26",
    dateStr: "Tuesday, 5/12 @ 4:30 PM",
    details:
      "We hosted a fireside with Manoj Leelanivas, President of HP Solutions, at Packard 101—on enterprise IT, AI, and his path from Juniper to HPE.",
    longDateStr: "Tuesday, May 12, 2026 · 4:30–5:30 PM PST",
    longDetails: [
      "IEEE Stanford hosted a fireside chat with Manoj Leelanivas, President of HP Solutions.",
      "Manoj served as the Chief Operating Officer of Juniper Networks, a $5B+ global leader acquired by HPE in July 2025. Previously, Manoj was President and CEO of Cyphort, a pioneer in security analytics technology. He earlier held multiple senior leadership roles at Juniper, including EVP of Sales for Advanced Technologies and EVP/GM of the Software Business Group. He serves on the boards of Automation Anywhere, a global leader in Agentic Process Automation, and Forescout Technologies, a Cybersecurity leader.",
      "Manoj holds degrees from NIT Karnataka and the University of Kentucky and is a graduate of the Stanford Executive Business Program.",
    ],
  },
  {
    id: 15,
    date: "2026-05-20T19:00:00",
    title: "Well-Being With Woz",
    shortDateStr: "5/20/26",
    dateStr: "Wednesday, 5/20 @ 7:00 PM",
    details:
      "We hosted an interview & Q&A with Steve and Janet Wozniak on nurturing happiness and wellbeing in partnership with Stanford Speakers Bureau, Wellness Buddies, Stanford Mental Health Outreach, and SUPER.",
    longDateStr: "Wednesday, May 20, 2026 · 7:00–8:00 PM PST",
    longDetails: [
      'IEEE Stanford hosted "Well-being with Woz," an interview and Q&A with Steve Wozniak (co-founder of Apple) and Janet Wozniak (former Apple employee in IT and Education) on nurturing happiness and wellbeing.',
      "Presented by Wellness Buddies & Stanford Mental Health Outreach, in partnership with Stanford Speakers Bureau, IEEE, and SUPER. Special thanks to the Office of Student Engagement.",
    ],
  },
];

export function getUpcomingEvents(now = new Date()): UpcomingEvent[] {
  return upcomingEventsRaw
    .filter((event) => {
      if (!event.date) return true;
      return new Date(event.date) >= now;
    })
    .sort((a, b) => {
      if (!a.date) return -1;
      if (!b.date) return 1;
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
}

export function getRecentEvents(now = new Date()): UpcomingEvent[] {
  return upcomingEventsRaw
    .filter((event) => {
      if (!event.date) return false;
      return new Date(event.date) < now;
    })
    .sort(
      (a, b) =>
        new Date(b.date!).getTime() - new Date(a.date!).getTime(),
    );
}

export function getBannerEvent(now = new Date()) {
  const halfHourAgo = new Date(now.getTime() - 30 * 60 * 1000);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(23, 59, 59, 999);

  const candidates = upcomingEventsRaw.filter((event) => {
    if (!event.date) return false;
    const d = new Date(event.date);
    return d >= halfHourAgo && d <= tomorrow;
  });

  if (candidates.length === 0) return null;

  const chosen = candidates.reduce((closest, event) => {
    const closestDiff = Math.abs(new Date(closest.date!).getTime() - now.getTime());
    const eventDiff = Math.abs(new Date(event.date!).getTime() - now.getTime());
    return eventDiff < closestDiff ? event : closest;
  });

  return {
    ...chosen,
    isOngoing: new Date(chosen.date!) <= now,
  };
}

export const pastHighlightData: PastHighlight[] = [
  {
    id: 1,
    dateStr: "2009–2010",
    title: "Jensen Huang · Tegra & NVIDIA's Mobile Strategy",
    details:
      "Founder & CEO of NVIDIA. One of the most influential leaders in AI and computing.",
  },
  {
    id: 2,
    dateStr: "2008–2009",
    title: "Marissa Mayer · Google: Creativity & Innovation",
    details: "Former CEO of Yahoo. Early Google leader and Silicon Valley pioneer.",
  },
  {
    id: 3,
    dateStr: "2009–2010",
    title: "Mark Horowitz · Trends in VLSI Automation",
    details:
      "Stanford EE professor, Rambus co-founder, pioneer of modern VLSI design.",
  },
  {
    id: 4,
    dateStr: "2010–2011",
    title: "Clara Shih · Stanford IEEE Tech Talk",
    details:
      "Founder of Hearsay Systems, former Salesforce exec, Starbucks Board member.",
  },
  {
    id: 5,
    dateStr: "2011–2012",
    title: "Martin Hellman · Public Key Cryptography",
    details: "Turing Award winner and co-inventor of modern cryptography.",
  },
  {
    id: 6,
    dateStr: "2011–2012",
    title: "Fei-Fei Li · Lunch with CS/EE Faculty",
    details:
      "Co-director of Stanford HAI, world leader in computer vision and AI.",
  },
  {
    id: 7,
    dateStr: "2011–2012",
    title: "Naveen Verma · Embedded DSP to Embedded AI",
    details:
      "Dean of Engineering at Princeton; expert in ML hardware & biosensing.",
  },
  {
    id: 8,
    dateStr: "2008–2009",
    title: "Craig Weissman · Salesforce.com Platform",
    details:
      "Founding CTO of Salesforce Platform, co-founder of Duetto (cloud SaaS).",
  },
  {
    id: 9,
    dateStr: "2008–2009",
    title: "Burak GökTürk · Visual Search & Riya/Like.com",
    details: "Founder of Like.com (acquired by Google). Vision & AI leader.",
  },
  {
    id: 10,
    dateStr: "2011–2012",
    title: "Tom Coughlin · Mountains of Data",
    details: "IEEE President (2024). Leading voice in storage and data systems.",
  },
];

export const eventsArchiveData: ArchiveYear[] = [
  {
    id: "2013-2014",
    label: "2013–2014",
    events: ["Walmart Labs · Big/Fast/Heterogenous Data — Feb 12, 2013"],
  },
  {
    id: "2011-2012",
    label: "2011–2012",
    events: [
      "Feedback Communication Systems — Nov 30, 2011",
      "Embedded AI Biomedical Sensors — Nov 16, 2011",
      "Groupon Tech Talk — Nov 14, 2011",
      "Lunch with Women Faculty — Nov 10, 2011",
      "Body Area Networks — Oct 26, 2011",
      "Millibits to Terabits — Oct 21, 2011",
      "EDS Discussion — Oct 21, 2011",
      "Big/Little Sister Mentorship — Oct 20, 2011",
      "Twitter Tech Talk — Oct 18, 2011",
      "Women Engineers Picnic — Oct 10, 2011",
      "Boeing Ethics Talk — Oct 7, 2011",
      "IEEE BBQ Night — Oct 6, 2011",
      "Public Key Crypto — Sep 28, 2011",
      "Mountains of Data — Sep 15, 2011",
    ],
  },
  {
    id: "2010-2011",
    label: "2010–2011",
    events: [
      "New Frontiers in Computing — July 16, 2011",
      "Industry vs B-School vs Grad School — May 5, 2011",
      "ESD Distinguished Lecture — Apr 14, 2011",
      "Writing Productivity Workshop — Apr 6, 2011",
      "Lockheed Systems Engineering — Mar 29, 2011",
      "IEEE/ACM Pi Day — Mar 14, 2011",
      "IP Law & Entrepreneurship — Mar 2, 2011",
      "Flow of Information in Networks — Feb 22, 2011",
      "GOLD Opportunities — Feb 17, 2011",
      "Clash of the Bay Mixer — Feb 13, 2011",
      "Apple Networking Night — Jan 25, 2011",
      "Social Media & Web Search — Jan 10, 2011",
      "Mentorship Kickoff — Jan 5, 2011",
    ],
  },
  {
    id: "2009-2010",
    label: "2009–2010",
    events: [
      "Tomographic Imaging — Nov 4, 2010",
      "Congressional Fellowship Info — Nov 4, 2010",
      "NVIDIA Tegra Strategy (Huang) — Nov 1, 2010",
      "Trends in VLSI (Horowitz) — Oct 26, 2010",
      "Clara Shih Tech Talk — Oct 24, 2010",
      "Twitter Tech Talk — Oct 19, 2010",
      "IEEE BBQ Night — Sep 24, 2010",
      "Back to School BBQ — Sep 27, 2009",
      "EE vs CS Orientation — Oct 2, 2009",
      "Mentorship Kickoff — Oct 5, 2009",
      "Schlumberger Info Session — Oct 6, 2009",
    ],
  },
  {
    id: "2008-2009",
    label: "2008–2009",
    events: [
      "IEEE BBQ — Oct 6, 2008",
      "KLA-Tencor Session — Oct 20, 2008",
      "Marvell Info Session — Oct 28, 2008",
      "Orbital Sciences — Feb 1, 2008",
      "Marvell (Wong/Yu/Fang) — Jan 28, 2008",
      "Salesforce.com Talk — Dec 3, 2007",
      "Google (Marissa Mayer) — Nov 28, 2007",
      "Visual Search (GökTürk) — Nov 2, 2007",
      "Entrepreneurship in Latin America — Oct 29, 2007",
    ],
  },
];
