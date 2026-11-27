import { Github, Linkedin, Mail, MessageCircle, Youtube } from "lucide-react";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export function Footer() {
  const socials = [
    { icon: Github, href: siteConfig.links.github, label: "GitHub" },
    { icon: Linkedin, href: siteConfig.links.linkedin, label: "LinkedIn" },
    { icon: Youtube, href: siteConfig.links.youtube, label: "YouTube" },
    { icon: MessageCircle, href: whatsappHref(), label: "WhatsApp" },
    { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-[var(--border)] px-4 pb-10 pt-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-xs">
            <p className="font-display text-base font-semibold text-[var(--text)]">
              {siteConfig.name}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
              Full stack developer &amp; professional video editor, based in {siteConfig.location}.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-3 gap-x-8 gap-y-2.5 text-[13.5px]">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-2xl text-[var(--text-muted)] transition-colors hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 text-center text-[12.5px] text-[var(--text-faint)] md:text-left">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
