import type { Metadata } from "next";

// 👉 À PERSONNALISER : remplace par l'URL finale de ton site une fois déployé
const SITE_URL = "https://thomas-corde.vercel.app";

export const siteConfig: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Thomas Cordé | Portfolio",
  description:
    "Portfolio de Thomas Cordé — développeur fullstack web et systèmes embarqués / robotique. En recherche d'une alternance de 2 ans. Basé à Paris.",
  keywords: [
    "Thomas Cordé",
    "portfolio",
    "développeur fullstack",
    "alternance",
    "robotique",
    "embarqué",
    "react",
    "nextjs",
    "typescript",
    "arduino",
    "c++",
    "paris",
    "ETNA",
  ],
  authors: {
    name: "Thomas Cordé",
    url: "https://github.com/ThomasC-Banks",
  },
  openGraph: {
    title: "Thomas Cordé | Portfolio",
    description:
      "Développeur fullstack web & robotique, en recherche d'une alternance de 2 ans. Basé à Paris.",
    url: SITE_URL,
    siteName: "Thomas Cordé — Portfolio",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thomas Cordé | Portfolio",
    description:
      "Développeur fullstack web & robotique, en recherche d'une alternance de 2 ans.",
  },
};
