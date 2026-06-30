"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { useInView } from "react-intersection-observer";

// 👉 À PERSONNALISER :
// Créez un formulaire gratuit sur https://formspree.io puis collez votre ID ici
// (ex: "https://formspree.io/f/xxxxxxxx").
const FORM_ENDPOINT = "https://formspree.io/f/xykqdwgn";
const EMAIL = "corde_t@etna-alternance.net";
const GITHUB = "https://github.com/ThomasC-Banks";
const LINKEDIN = "https://www.linkedin.com/in/thomas-cord%C3%A9-08692a278/";

type Status = "idle" | "sending" | "success" | "error";

export const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-lg bg-[rgba(3,0,20,0.6)] border border-[#7042f85e] px-4 py-3 text-gray-100 placeholder-gray-500 outline-none focus:border-[#7042f8] transition";

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-6"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-[820px] rounded-3xl border border-[#7042f85e] bg-[rgba(3,0,20,0.55)] backdrop-blur-md px-8 sm:px-14 py-14"
      >
        <h2 className="text-3xl sm:text-5xl font-bold text-white text-center">
          Travaillons{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            ensemble
          </span>
        </h2>

        <p className="mt-5 text-gray-300 text-lg max-w-[600px] mx-auto text-center">
          Je recherche une alternance de 12 à 24 mois en développement fullstack
          ou en robotique / systèmes embarqués, pour ma 2ᵉ année à l&apos;ETNA.
          Une question, une opportunité ? Écrivez-moi.
        </p>

        <div className="mt-9 text-center">
          <p className="text-sm uppercase tracking-[3px] text-cyan-400 mb-4">
            Mes CV
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/cv-thomas-fullstack.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="py-3 px-6 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-medium hover:opacity-90 transition"
            >
              ⬇ CV Fullstack
            </a>
            <a
              href="/cv-thomas-robotique.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="py-3 px-6 rounded-lg bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-medium hover:opacity-90 transition"
            >
              ⬇ CV Robotique
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Votre nom"
              className={inputClass}
            />
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="Votre email"
              className={inputClass}
            />
          </div>
          <textarea
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Votre message"
            className={`${inputClass} resize-none`}
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-1 py-3 px-6 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {status === "sending" ? "Envoi…" : "Envoyer le message"}
          </button>

          {status === "success" && (
            <p className="text-green-400 text-sm text-center">
              Merci, votre message a bien été envoyé ✓
            </p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm text-center">
              Une erreur est survenue. Vous pouvez aussi m&apos;écrire directement
              à {EMAIL}.
            </p>
          )}
        </form>

        <div className="mt-10 flex flex-col items-center gap-5">
          <a
            href={`mailto:${EMAIL}`}
            className="text-gray-200 hover:text-cyan-400 transition"
          >
            {EMAIL}
          </a>
          <div className="flex gap-5">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="h-11 w-11 rounded-full border border-[#7042f85e] flex items-center justify-center text-gray-200 hover:text-white hover:border-[#7042f8] transition"
            >
              <RxGithubLogo className="h-5 w-5" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="h-11 w-11 rounded-full border border-[#7042f85e] flex items-center justify-center text-gray-200 hover:text-white hover:border-[#7042f8] transition"
            >
              <RxLinkedinLogo className="h-5 w-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
