import { About } from "@/components/main/about";
import { Contact } from "@/components/main/contact";
import { Hero } from "@/components/main/hero";
import { Parcours } from "@/components/main/parcours";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Parcours />
        <Contact />
      </div>
    </main>
  );
}
