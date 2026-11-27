export type ProjectCategory = "Web Apps" | "Websites" | "Video & Content";
export type ProjectStatus = "live" | "completed" | "in-development" | "concept";

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  stack: string[];
  image: string;
  /** Screenshot in public/, e.g. "/images/projects/my-app.jpg". Optional. */
  screenshot?: string;
  status: ProjectStatus;
  /** Only set these when the URL is real and reachable — the UI hides the button otherwise. */
  github?: string;
  demo?: string;
  year: string;
};

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  completed: "Completed — link coming soon",
  "in-development": "In development",
  concept: "Concept build",
};

// When a project is deployed, add its `demo` URL and set status to "live" — the
// "Live demo" button appears automatically.
export const projects: Project[] = [
  {
    slug: "recharge9ja",
    title: "Recharge9ja",
    description: "A data and airtime store for MTN, Airtel, Glo and 9mobile, with wallet, cart and admin dashboard.",
    longDescription:
      "A VTU (virtual top-up) web app for buying cheap data and airtime across all four Nigerian networks. Users sign up, fund a wallet, add plans for any phone number to a cart, and check out. The app detects the network from the number's prefix, keeps a transaction history, and has an admin side for managing data plans and users, a reseller option, an FAQ, and a dark mode. Payments are simulated in this version.",
    category: "Web Apps",
    stack: ["HTML", "CSS", "JavaScript", "Auth & sessions", "Admin dashboard"],
    image: "recharge",
    screenshot: "/images/projects/recharge9ja.jpg",
    status: "completed",
    year: "2026",
  },
  {
    slug: "inside-life-news",
    title: "INSIDE LIFE",
    description: "A live news site that pulls Nigerian and world headlines into one place, sorted by category.",
    longDescription:
      "A news website that pulls real-time headlines from NewsAPI and GNews and organises them into categories such as sports, politics, music, schools and celebrities. Stories refresh automatically, so the page stays current without a reload.",
    category: "Websites",
    stack: ["HTML", "CSS", "JavaScript", "NewsAPI", "GNews API"],
    image: "news",
    status: "completed",
    year: "2026",
  },
  {
    slug: "medicine-reminder-pro",
    title: "Medicine Reminder Pro",
    description: "A medication reminder that counts down to each dose and sounds an alarm when it's time.",
    longDescription:
      "A web app that helps people take their medicine on time. You add a medicine with one or more dose times, choose daily or alternate-day frequency, and add notes like \"take after food\". Each medicine shows its next dose with a live countdown. When a dose is due, the app plays an alarm and sends a browser notification. Medicines are saved in the browser and can be edited, deleted, or marked as taken.",
    category: "Web Apps",
    stack: ["HTML", "CSS", "JavaScript", "Notifications API", "localStorage"],
    image: "medicine",
    screenshot: "/images/projects/medicine-reminder-pro.jpg",
    status: "completed",
    year: "2026",
  },
  {
    slug: "pnl-calendar",
    title: "P&L Calendar Dashboard",
    description: "A trading journal that tracks daily and weekly profit and loss against your goals.",
    longDescription:
      "A calendar-style dashboard for traders. Log each day's profit or loss, and it works out daily and weekly totals, tracks progress against daily, weekly and monthly goals, and keeps everything saved in the browser so the journal is still there next time.",
    category: "Web Apps",
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    image: "pnl",
    screenshot: "/images/projects/pnl-calendar.jpg",
    status: "completed",
    year: "2025",
  },
];

export const projectCategories: ProjectCategory[] = ["Web Apps", "Websites", "Video & Content"];
