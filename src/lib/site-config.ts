export const siteConfig = {
  name: "Babalola Boluwatife Joel",
  shortName: "Boluwatife Joel",
  role: "Full Stack Developer • Professional Video Editor • Content Creator",
  location: "Osun State, Nigeria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://boluwatifejoel.dev",
  description:
    "Full stack developer and professional video editor in Osun State, Nigeria. I build responsive websites and web apps from front to back, and edit videos that people actually watch.",
  email: "Boluwatifejoel9@gmail.com",
  // Where contact-form messages are delivered.
  contactInbox: "boluwatifejoel9@gmail.com",
  // WhatsApp doubles as the primary phone contact.
  phone: "+234 913 834 5280",
  whatsappNumber: "2349138345280", // digits only, country code first, no leading +/0
  // Contact form delivery — same EmailJS account as the old portfolio (Portfol/index.html).
  // The public key is meant to be public. If you've restricted domains in EmailJS,
  // add your Vercel URL under Account → Security → Allowed origins.
  emailjs: {
    publicKey: "x38zCIeM_ec2tkLIJ",
    serviceId: "service_wsw3bg7",
    templateId: "template_1sitq0t",
  },
  // Put your CV at public/resume.pdf, then set this to "/resume.pdf" — the CV buttons appear automatically.
  resumeUrl: "" as string,
  // Leave a link empty ("") to hide its icon. Fill in GitHub/YouTube when you have them.
  links: {
    linkedin: "https://www.linkedin.com/in/boluwatife-babalola-583552433" as string,
    github: "" as string,
    youtube: "" as string,
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export const whatsappHref = (message?: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
