// Mirrors the "Technical skills" column of the CV.

export type SkillGroup = {
  category: string;
  items: { name: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Web development",
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "React.js" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    // Based on your Express servers. Add a database (e.g. MongoDB) here once you've used one in a project.
    category: "Backend & tools",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "Third-party APIs" },
      { name: "Vite" },
      { name: "Vercel" },
    ],
  },
  {
    category: "Creative",
    items: [{ name: "Video Editing" }, { name: "Content Creation" }, { name: "Basic Graphic Design" }],
  },
  {
    category: "Productivity",
    items: [{ name: "Microsoft Word" }, { name: "Microsoft Excel" }, { name: "Google Workspace" }],
  },
  {
    category: "Soft skills",
    items: [
      { name: "Communication" },
      { name: "Teamwork" },
      { name: "Problem Solving" },
      { name: "Time Management" },
      { name: "Leadership" },
    ],
  },
];

export const techBadges = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "REST APIs",
  "Responsive Design",
  "Vite",
  "Vercel",
  "Video Editing",
  "Content Creation",
  "Graphic Design",
];
