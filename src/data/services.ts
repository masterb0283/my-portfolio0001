import type { LucideIcon } from "lucide-react";
import { CodeXml, LayoutTemplate, MonitorSmartphone, Clapperboard, Megaphone, Palette } from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    icon: CodeXml,
    title: "Full Stack Web Apps",
    description: "Websites and web apps built front to back: the pages people use and the server and database behind them.",
    deliverables: ["React or JavaScript frontend", "Node.js / Express backend", "Logins, forms and deployment"],
  },
  {
    icon: LayoutTemplate,
    title: "Landing & Portfolio Pages",
    description: "One focused page that explains what you do and gets visitors to take action.",
    deliverables: ["Clear structure and copy", "Contact and WhatsApp links", "Simple, modern UI"],
  },
  {
    icon: MonitorSmartphone,
    title: "Website Fixes & Improvements",
    description: "Already have a site? I'll make it work properly on phones and load faster.",
    deliverables: ["Mobile responsiveness fixes", "Layout and design clean-up", "Performance improvements"],
  },
  {
    icon: Clapperboard,
    title: "Professional Video Editing",
    description: "Short-form and long-form edits for brands, creators and events, from rough cut to final export.",
    deliverables: ["Reels, TikToks and Shorts", "YouTube videos", "Captions and simple motion graphics"],
  },
  {
    icon: Megaphone,
    title: "Content Creation",
    description: "Content plans and posts for Instagram, Facebook, YouTube and X.",
    deliverables: ["Content strategy", "Post and video ideas", "Consistent posting plan"],
  },
  {
    icon: Palette,
    title: "Branding Basics",
    description: "A simple, consistent look for your brand across your website and social pages.",
    deliverables: ["Basic graphic design", "Social media visuals", "Brand colours and style"],
  },
];
