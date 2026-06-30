"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

type Project = {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: readonly string[];
  link: string;
  demo: string;
};

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[680px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#7042f88b] bg-[#0a0420] shadow-2xl shadow-[#2A0E61]/60"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/50 border border-[#7042f85e] text-gray-200 hover:text-white hover:border-[#7042f8] transition flex items-center justify-center"
            >
              ✕
            </button>

            <Image
              src={project.image}
              alt={project.title}
              width={1200}
              height={675}
              className="w-full object-cover rounded-t-2xl"
            />

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {project.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-[rgba(112,66,248,0.15)] border border-[rgba(112,66,248,0.35)] text-[#b49bff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-gray-300 leading-relaxed">
                {project.longDescription}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="py-2.5 px-5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-medium hover:opacity-90 transition"
                  >
                    Voir le code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="py-2.5 px-5 rounded-lg border border-[#7042f88b] text-gray-200 hover:border-[#7042f8] hover:text-white transition"
                  >
                    Démo en ligne
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
