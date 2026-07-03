"use client";

import { motion, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";

const PARAGRAPH =
  "Tout a commencé par une passion : les jeux vidéo. C'est en y jouant que l'envie de comprendre ce qui se cache derrière l'écran m'a poussé à étudier l'informatique. Aujourd'hui à l'ETNA, je me forme entre deux univers : le développement web et mobile fullstack, en TypeScript et React, et la robotique embarquée, où je programme des microcontrôleurs en C et C++. La robotique est devenus un réel centre d'intérêt depuis les récents module éffectué à l'école. Je prévois aussi d'effecteur des petits projets. Je recherche actuellement une alternance de 2 ans pour mettre tout cela en pratique.";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.022, delayChildren: 0.15 },
  },
};

const word: Variants = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

  return (
    <section
      id="about-me"
      className="flex flex-col items-center justify-center py-24 px-6"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full max-w-[1000px]"
      >
        {/* lueur animée */}
        <div className="about-glow" aria-hidden="true" />

        <div className="relative rounded-3xl border border-[#7042f85e] bg-[rgba(3,0,20,0.55)] backdrop-blur-md px-8 sm:px-16 py-14 sm:py-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-3xl sm:text-5xl font-bold text-white text-center mb-3"
          >
            À propos{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              de moi
            </span>
          </motion.h2>

          {/* petit trait dégradé sous le titre */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mb-10 h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 origin-center"
          />

          <motion.p
            variants={container}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="text-lg sm:text-xl leading-relaxed sm:leading-loose text-gray-200 font-light text-center flex flex-wrap justify-center gap-x-[0.35ch] gap-y-1 max-w-[760px] mx-auto"
          >
            {PARAGRAPH.split(" ").map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block">
                {w}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </motion.div>

      <style jsx>{`
        .about-glow {
          position: absolute;
          inset: -2px;
          border-radius: 1.5rem;
          background: linear-gradient(
            120deg,
            rgba(112, 66, 248, 0.45),
            rgba(46, 166, 255, 0.45),
            rgba(112, 66, 248, 0.45)
          );
          background-size: 200% 200%;
          filter: blur(24px);
          opacity: 0.4;
          z-index: 0;
          animation: glowMove 8s ease infinite;
        }
        @keyframes glowMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .about-glow {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};
