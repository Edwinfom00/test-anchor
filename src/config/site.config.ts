/**
 * Configuration globale du site ANCHOR * 
 * @see XXXXXXXXXXXXXXXXXXXXXXXXXXXX
 */

export const siteConfig = {
    name: "ANCHOR Compétence",
    description: "Cabinet de conseil et de formation spécialisé en QHSE, audits, certifications ISO et management de projets",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://anchorcompetence.com",

    // Chemins des assets
    logo: {
        main: "/images/logo.svg",
        white: "/images/logo-white.svg",
        icon: "/images/icon.svg",
    },

    // Informations de contact
    contact: {
        email: "contact@anchorcompetence.com",
        phone: "+237 XXX XXX XXX",
        address: "Cameroun",
    },

    // Réseaux sociaux
    social: {
        facebook: "#",
        linkedin: "#",
        twitter: "#",
    },

    // Langues supportées
    locales: ["fr", "en"] as const,
    defaultLocale: "fr" as const,
} as const;

export type Locale = (typeof siteConfig.locales)[number];
