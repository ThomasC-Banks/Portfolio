"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import { TerminalWindow } from "@/components/sub/terminal-window";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-between gap-12 px-6 sm:px-12 lg:px-20 mt-32 lg:mt-40 w-full z-[20]"
    >
      {/* Colonne gauche */}
      <div className="flex-1 flex flex-col gap-5 justify-center text-start max-w-[640px]">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box w-fit py-[8px] px-[14px] border border-[#7042f88b] bg-[rgba(112,66,248,0.08)]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">Portfolio</h1>
        </motion.div>

        <motion.a
          variants={slideInFromLeft(0.2)}
          href="#contact"
          className="w-fit flex items-center gap-2 py-[7px] px-[14px] rounded-full border border-[rgba(39,201,63,0.4)] bg-[rgba(39,201,63,0.08)] text-[13px] text-green-300 hover:border-[rgba(39,201,63,0.7)] transition"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>
          En recherche d&apos;alternance · 2 ans
        </motion.a>

        <motion.div
          variants={slideInFromLeft(0.3)}
          className="flex flex-col gap-3 mt-2"
        >
          <div className="relative h-32 w-32 rounded-full overflow-hidden border-2 border-[#7042f8] shadow-lg shadow-[#7042f8]/30">
            <Image
              src="/profile.png"
              alt="Thomas Cordé"
              fill
              draggable={false}
              className="object-cover select-none"
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Thomas Cordé
            </h2>
            <p className="text-[15px] text-gray-400 mt-1">
              Développeur Fullstack &amp; Robotique · Paris
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-2 text-4xl sm:text-5xl font-bold text-white max-w-[600px]"
        >
          <span>
            Du{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              fullstack web
            </span>{" "}
            aux robots autonomes.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 max-w-[600px]"
        >
          Je conçois des applications web et mobiles, et je programme des robots
          en C / C++. Découvrez mes projets et mes compétences.
        </motion.p>

        <motion.a
          variants={slideInFromLeft(1)}
          href="#projects"
          className="py-3 px-6 button-primary text-center text-white cursor-pointer rounded-lg w-fit"
        >
          Voir mes projets
        </motion.a>
      </div>

      {/* Colonne droite : terminal */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="flex-1 flex justify-center lg:justify-end items-center w-full"
      >
        <TerminalWindow />
      </motion.div>
    </motion.div>
  );
};
