"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";

import { PARCOURS } from "@/constants";

type Step = (typeof PARCOURS)[number];

const TimelineItem = ({ item, index }: { item: Step; index: number }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const isLeft = index % 2 === 0;
  const isFormation = item.kind === "Formation";

  return (
    <div
      ref={ref}
      className="relative md:grid md:grid-cols-2 md:gap-10 mb-12 last:mb-0"
    >
      {/* point sur la ligne */}
      <span
        className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-2 z-10 h-4 w-4 rounded-full ring-4 ring-[#030014] transition-all duration-500 ${
          inView
            ? "bg-gradient-to-r from-purple-500 to-cyan-500 scale-100"
            : "bg-[#2A0E61] scale-75"
        }`}
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`pl-12 md:pl-0 ${
          isLeft
            ? "md:col-start-1 md:flex md:flex-col md:items-end md:text-right md:pr-2"
            : "md:col-start-2 md:pl-2"
        }`}
      >
        <div className="w-full md:max-w-[380px] rounded-xl border border-[#7042f85e] bg-[rgba(3,0,20,0.55)] backdrop-blur-sm p-5 transition duration-300 hover:border-[#7042f8] hover:shadow-lg hover:shadow-[#7042f8]/20">
          <div
            className={`flex flex-wrap items-center gap-2 ${
              isLeft ? "md:justify-end" : ""
            }`}
          >
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[rgba(112,66,248,0.15)] border border-[rgba(112,66,248,0.35)] text-[#b49bff]">
              {isFormation ? "🎓" : "💼"} {item.kind}
            </span>
            <span className="text-[11px] font-mono text-cyan-400 bg-[rgba(46,166,255,0.1)] border border-[rgba(46,166,255,0.3)] px-2.5 py-1 rounded-full">
              {item.period}
            </span>
          </div>
          <h4 className="text-lg font-semibold text-white mt-3">{item.title}</h4>
          <p className="text-sm text-cyan-400 mt-0.5">{item.subtitle}</p>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            {item.detail}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export const Parcours = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start center", "end center"],
  });
  const fillScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="parcours"
      className="flex flex-col items-center justify-center py-20 px-6"
    >
      <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-16">
        Mon Parcours
      </h2>

      <div ref={trackRef} className="relative w-full max-w-[900px]">
        {/* rail statique */}
        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-[#7042f83b] rounded-full" />
        {/* remplissage progressif au scroll */}
        <motion.div
          style={{ scaleY: fillScale }}
          className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-purple-500 to-cyan-500"
        />

        <div className="relative">
          {PARCOURS.map((item, i) => (
            <TimelineItem key={item.title + i} item={item} index={i} />
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-center gap-3 text-gray-300">
        <span className="text-sm uppercase tracking-[3px] text-cyan-400">
          Langues
        </span>
        <span className="px-3 py-1 rounded-md bg-[rgba(112,66,248,0.15)] border border-[rgba(112,66,248,0.35)] text-[#b49bff] text-sm">
          Anglais · B2 (Cambridge)
        </span>
        <span className="px-3 py-1 rounded-md bg-[rgba(112,66,248,0.15)] border border-[rgba(112,66,248,0.35)] text-[#b49bff] text-sm">
          Français · Natif
        </span>
      </div>
    </section>
  );
};
