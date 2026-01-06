/**
 * Système de traduction multilingue (FR/EN)
 */

export const translations = {
    fr: {
        common: {
            readMore: "En savoir plus",
            contact: "Contact",
            learnMore: "Découvrir",
            viewAll: "Voir tout",
            download: "Télécharger",
            register: "S'inscrire",
            send: "Envoyer",
            close: "Fermer",
            search: "Rechercher",
            filter: "Filtrer",
            loading: "Chargement...",
        },
        nav: {
            home: "Accueil",
            about: "À propos",
            formations: "Formations",
            services: "Services",
            blog: "Actualités",
            contact: "Contact",
        },
        home: {
            hero: {
                title: "Développez le Leadership de Demain",
                subtitle: "Formations stratégiques pour cadres, managers et dirigeants engagés dans la transformation de leur organisation",
                cta: "Découvrir nos formations",
            },
            about: {
                title: "ANCHOR : Votre partenaire vers l'excellence",
                subtitle: "pour la maîtrise des risques",
            },
        },
        formations: {
            title: "Nos Formations",
            categories: "Catégories",
            duration: "Durée",
            level: "Niveau",
            mode: "Mode",
            onshore: "Formations Onshore",
            offshore: "Formations Offshore",
            qhse: "Formations QHSE",
        },
    },
    en: {
        common: {
            readMore: "Read more",
            contact: "Contact",
            learnMore: "Learn more",
            viewAll: "View all",
            download: "Download",
            register: "Register",
            send: "Send",
            close: "Close",
            search: "Search",
            filter: "Filter",
            loading: "Loading...",
        },
        nav: {
            home: "Home",
            about: "About",
            formations: "Training",
            services: "Services",
            blog: "News",
            contact: "Contact",
        },
        home: {
            hero: {
                title: "Develop Tomorrow's Leadership",
                subtitle: "Strategic training for executives, managers and leaders committed to transforming their organization",
                cta: "Discover our training",
            },
            about: {
                title: "ANCHOR: Your partner towards excellence",
                subtitle: "for risk management",
            },
        },
        formations: {
            title: "Our Training Programs",
            categories: "Categories",
            duration: "Duration",
            level: "Level",
            mode: "Mode",
            onshore: "Onshore Training",
            offshore: "Offshore Training",
            qhse: "QHSE Training",
        },
    },
} as const;

export type TranslationKey = keyof typeof translations.fr;
