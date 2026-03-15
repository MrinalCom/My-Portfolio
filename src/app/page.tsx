import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="w-full">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
      
      <footer className="w-full py-6 md:py-8 border-t border-border/50 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Mrinal Anand. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Designed & Built with Next.js, Tailwind CSS, and Framer Motion.
        </p>
      </footer>
    </main>
  );
}
