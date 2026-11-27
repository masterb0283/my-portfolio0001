import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Resume } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";

// GithubGraph, Testimonials and BlogPreview are hidden until there is real content for them:
// a GitHub profile, quotes from actual clients, and published posts.
// Re-add them here when you're ready (the components are still in src/components/sections).

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Services />
      <Resume />
      <Contact />
    </>
  );
}
