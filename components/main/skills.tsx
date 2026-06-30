"use client";

import dynamic from "next/dynamic";

import { TechStackGrid } from "@/components/sub/tech-stack-grid";

const SkillsConstellation = dynamic(
  () => import("@/components/sub/skills-constellation"),
  { ssr: false }
);

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 z-[10]">
        Stack maîtrisée
      </h2>

      <div className="z-[10] w-full max-w-[1100px]">
        <SkillsConstellation />
      </div>

      <div className="z-[10] w-full mt-6">
        <TechStackGrid />
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
