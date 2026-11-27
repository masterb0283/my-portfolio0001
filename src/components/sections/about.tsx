"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { education, certifications } from "@/data/resume";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

const highlights = [
  { value: "Full stack", label: "Frontend, backend, database" },
  { value: "Since 2024", label: "Building for clients" },
  { value: "Code + video", label: "Development and editing" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="I build the parts people see, and the parts that keep them working"
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: bio + timeline */}
          <div>
            <p className="text-[16px] leading-relaxed text-[var(--text-muted)]">
              I&apos;m a full stack developer and professional video editor
              based in Osun State, Nigeria. I trained in full stack web
              development at MALhub Coding Tech Hub, and since 2024 I&apos;ve
              been building websites and web apps end to end: the pages
              people use, the server and database behind them, and making
              sure it all works just as well on a phone as on a laptop.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-muted)]">
              I didn&apos;t take the usual route into tech. I studied English
              Education at Ekiti State University and graduated with a 2:1.
              Before that, I spent years helping run my family&apos;s business.
              Both taught me to communicate clearly, stay organised, and
              listen to what a client actually needs before I start building.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[var(--text-muted)]">
              Video editing is the other half of my work. I edit short-form
              and long-form content for social media, and it&apos;s taught me
              pacing and attention to small details, which I bring into every
              site I build.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-2.5 sm:gap-4">
              {highlights.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl px-2.5 py-4 text-center sm:px-4 sm:py-5">
                  <p className="font-display text-[15px] font-semibold leading-tight text-[var(--text)] xs:text-lg sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-tight text-[var(--text-faint)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="flex items-center gap-2 font-display text-[15px] font-semibold text-[var(--text)]">
                <GraduationCap className="h-4 w-4 text-accent" />
                Education
              </h3>
              <div className="mt-4 space-y-4 border-l border-[var(--border)] pl-5">
                {education.map((ed) => (
                  <div key={ed.title} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-accent" />
                    <p className="text-[14px] font-medium text-[var(--text)]">{ed.title}</p>
                    <p className="text-[13px] text-[var(--text-muted)]">{ed.org}</p>
                    <p className="font-mono text-[11.5px] text-[var(--text-faint)]">{ed.period}</p>
                  </div>
                ))}
              </div>
            </div>

            {certifications.length > 0 && (
            <div className="mt-10">
              <h3 className="flex items-center gap-2 font-display text-[15px] font-semibold text-[var(--text)]">
                <Award className="h-4 w-4 text-accent" />
                Certifications
              </h3>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {certifications.map((c) => (
                  <Card key={c.title} className="px-4 py-3.5">
                    <p className="text-[13.5px] font-medium leading-snug text-[var(--text)]">
                      {c.title}
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--text-faint)]">
                      {c.org} · {c.year}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
            )}
          </div>

          {/* Right: tools I work with, grouped */}
          <div className="space-y-5">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: gi * 0.06 }}
              >
                <Card className="p-6">
                  <p className="mb-4 font-mono text-[12px] text-[var(--text-faint)]">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] text-[var(--text)]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
