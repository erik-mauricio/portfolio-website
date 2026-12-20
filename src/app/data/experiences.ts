export type Experience = {
  company: string;
  title: string;
  subtitle: string;
  date: string;
  isActive: boolean;
  /** Wrap skills in **double asterisks** to show them bold in the skill color. */
  description: string;
};

// Current roles first, then past roles.
export const experiences: Experience[] = [
  {
    company: "Cornell Hack4Impact",
    title: "Software Developer",
    subtitle: "Ithaca, NY",
    date: "Aug. 2025 – Present",
    isActive: true,
    description:
      "Build full-stack features for Rethink Food's nonprofit platform, including **Next.js** map components and **Mapbox**-powered views for 204 partner organizations, plus a **Deck.gl** visualization modeling food distribution serving 30K meals weekly.",
  },
  {
    company: "Cornell University",
    title: "Web Development Undergraduate Teaching Assistant",
    subtitle: "INFO 2300 · Full-stack dev",
    date: "Aug. 2025 – Present",
    isActive: true,
    description:
      "Lead weekly labs and office hours across 3 terms for 40+ students, supporting full-stack development exercises and projects in **React**, **Node**, **Express** and **MongoDB**.",
  },
  {
    company: "SHPE",
    title: "Corporate Chair",
    subtitle: "Ithaca, NY · Student org",
    date: "May 2026 – Present",
    isActive: true,
    description:
      "Secured 4 corporate sponsorships and planned 3 recruiting and professional development events through outreach to 80+ companies.",
  },
  {
    company: "County of Orange",
    title: "Data Engineer Intern",
    subtitle: "Santa Ana, CA",
    date: "May 2026 – Aug. 2026",
    isActive: false,
    description:
      "Built a full-stack **Next.js** data intake app with SSO, eliminating 60+ hours of annual Excel cleanup across 100 performance measures, and designed a normalized **MSSQL** database powering a real-time **Power BI** dashboard for 3M residents.",
  },
];
