/**
 * Configuration de la navigation du site
 */

export interface NavItem {
    label: string;
    href: string;
    description?: string;
    children?: NavItem[];
}

export const mainNavigation: NavItem[] = [
    {
        label: "Accueil",
        href: "/",
    },
    {
        label: "Formations",
        href: "/formations",
        children: [
            {
                label: "Formations Onshore",
                href: "/formations/onshore",
                description: "Sécurité et prévention pour opérations terrestres",
            },
            {
                label: "Formations Offshore",
                href: "/formations/offshore",
                description: "Opérations maritimes et pétrolières",
            },
            {
                label: "Formations QHSE",
                href: "/formations/qhse",
                description: "Certifications ISO et management",
            },
        ],
    },
    {
        label: "À propos",
        href: "/about",
    },
    {
        label: "Accompagnement",
        href: "/certification-support",
    },
    {
        label: "Actualités",
        href: "/news",
    },
    {
        label: "Contact",
        href: "/contact",
    },
];

export const footerNavigation = {
    company: [
        { label: "À propos", href: "/about" },
        { label: "Notre vision", href: "/about#vision" },
        { label: "Notre mission", href: "/about#mission" },
        { label: "Nos valeurs", href: "/about#valeurs" },
    ],
    formations: [
        { label: "Formations Onshore", href: "/formations/onshore" },
        { label: "Formations Offshore", href: "/formations/offshore" },
        { label: "Formations QHSE", href: "/formations/qhse" },
        { label: "Calendrier", href: "/formations/calendrier" },
    ],
    resources: [
        { label: "Actualités", href: "/news" },
        { label: "Accompagnement Certification", href: "/certification-support" },
        { label: "Téléchargements", href: "/ressources" },
        { label: "FAQ", href: "/faq" },
        { label: "Certifications", href: "/certifications" },
    ],
    legal: [
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Politique de confidentialité", href: "/confidentialite" },
        { label: "CGV", href: "/cgv" },
    ],
};
