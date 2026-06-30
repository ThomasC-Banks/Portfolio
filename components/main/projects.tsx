"use client";

import { useState } from "react";

import { ProjectCard } from "@/components/sub/project-card";
import { ProjectModal } from "@/components/sub/project-modal";
import { PROJECTS } from "@/constants";

type Project = (typeof PROJECTS)[number];

export const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        Mes Projets
      </h1>

      <div className="h-full w-full flex flex-col md:flex-row md:flex-wrap justify-center gap-10 px-10">
        {PROJECTS.map((project) => (
          <div key={project.title} className="w-full md:w-[calc(33.333%-2.5rem)]">
            <ProjectCard
              src={project.image}
              title={project.title}
              description={project.description}
              tags={project.tags}
              onClick={() => setSelected(project)}
            />
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
