/**
 * Données des formations ANCHOR
 * Source: docs-ref/doc-ref.txt
 */

import { Formation, FormationCategoryInfo } from "@/types/formation.types";

export const formationCategories: FormationCategoryInfo[] = [
    {
        id: "onshore",
        name: "Formations Onshore",
        description: "Formations en sécurité et prévention pour les opérations terrestres",
        icon: "building",
        color: "#0B5ED7",
    },
    {
        id: "offshore",
        name: "Formations Offshore",
        description: "Formations spécialisées pour les opérations maritimes et pétrolières",
        icon: "ship",
        color: "#5DA9E9",
    },
    {
        id: "qhse",
        name: "Formations QHSE",
        description: "Qualité, Hygiène, Sécurité, Environnement et certifications ISO",
        icon: "shield",
        color: "#F59E0B",
    },
];

// Formations ONSHORE
export const formationsOnshore: Formation[] = [
    {
        id: "onshore-1",
        slug: "premier-secours",
        title: "Premier Secours",
        description: "Formation aux gestes de premiers secours en milieu professionnel",
        category: "onshore",
        duration: "1 jour",
        durationDays: 1,
        level: "debutant",
        mode: ["presentiel"],
    },
    {
        id: "onshore-2",
        slug: "securite-incendie",
        title: "Sécurité Incendie",
        description: "Prévention et lutte contre les incendies",
        category: "onshore",
        duration: "2 jours",
        durationDays: 2,
        level: "debutant",
        mode: ["presentiel"],
    },
    // ... autres formations onshore
];
