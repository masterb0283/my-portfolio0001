"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { techBadges } from "@/data/skills";
import { ParticleField } from "@/components/shared/particle-field";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-32"
    >
      {/* Animated gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-[70%] rounded-full bg-accent/20 blur-[120px] animate-glow-pulse" />
        <div
          className="absolute right-0 top-1/3 h-[420px] w-[420px] translate-x-1/3 rounded-full bg-[var(--color-accent-2)]/20 blur-[110px] animate-glow-pulse"
          style={{ animationDelay: "1.5s" }}
        />
        <div className="noise absolute inset-0 opacity-40" />
      </div>

      <ParticleField />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* Text */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 min-w-0 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            variants={item}
            className="glass mb-6 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-3.5 py-1.5 text-[12.5px] text-[var(--text-muted)] sm:mb-7 sm:text-[13px]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {siteConfig.location}
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--text-faint)]" />
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-balance font-display text-[clamp(2.15rem,6.4vw,4.1rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text)]"
          >
            I build fast, reliable websites and{" "}
            <span className="bg-gradient-to-r from-accent to-[var(--color-accent-2)] bg-clip-text text-transparent">
              web apps
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl text-balance text-[15.5px] leading-relaxed text-[var(--text-muted)] sm:mt-6 sm:text-[17px] lg:mx-0"
          >
            Hi, I&apos;m {siteConfig.shortName}, a full stack developer and
            professional video editor. I build websites and web apps from start
            to finish: the pages people use, and the server and database behind
            them. I also edit videos for brands and creators.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
          >
            <Button size="lg" className="w-full sm:w-auto" onClick={() => scrollTo("#projects")}>
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => scrollTo("#contact")}
            >
              Work with me
            </Button>
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                download
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl px-4 text-[15px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            )}
          </motion.div>

          <motion.div variants={item} className="relative mt-12 overflow-hidden sm:mt-14">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--bg)] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--bg)] to-transparent" />
            <div className="flex w-max animate-marquee gap-2.5">
              {[...techBadges, ...techBadges].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="glass shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto w-full min-w-0 max-w-[250px] xs:max-w-[290px] sm:max-w-[340px] lg:order-2 lg:max-w-[430px]"
        >
          <div
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/25 to-[var(--color-accent-2)]/20 blur-3xl"
            aria-hidden
          />
          <div className="lg:animate-float">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/boluwatife-portrait.jpg"
                alt={`Portrait of ${siteConfig.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 430px, (min-width: 640px) 340px, 290px"
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,9,13,0.82) 0%, rgba(8,9,13,0.2) 38%, transparent 60%)",
                }}
              />
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                <p className="font-display text-base font-semibold text-white sm:text-lg">
                  {siteConfig.shortName}
                </p>
                <p className="mt-0.5 text-[12px] text-white/75">Full Stack · Video · Content</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -left-10 top-10 hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-xl sm:block"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)]">
                Status
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-medium text-[var(--text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to projects
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.95, duration: 0.6 }}
              className="absolute -right-8 bottom-24 hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-xl sm:block"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)]">
                Building since
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[var(--text)]">2024</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
