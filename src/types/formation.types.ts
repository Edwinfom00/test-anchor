/**
 * Types TypeScript pour les formations ANCHOR
 */

export type FormationCategory = "onshore" | "offshore" | "qhse";

export type FormationLevel = "debutant" | "intermediaire" | "avance" | "expert";

export type FormationMode = "presentiel" | "en-ligne" | "hybride";

export interface Formation {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: FormationCategory;
    duration: string; // Ex: "2 jours", "5 jours"
    durationDays: number;
    level?: FormationLevel;
    mode?: FormationMode[];
    objectives?: string[];
    prerequisites?: string[];
    program?: ProgramModule[];
    certification?: string;
    price?: number;
    priceInfo?: string;
    image?: string;
    featured?: boolean;
    tags?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ProgramModule {
    title: string;
    duration?: string;
    topics: string[];
}

export interface FormationSession {
    id: string;
    formationId: string;
    startDate: Date;
    endDate: Date;
    location: string;
    mode: FormationMode;
    availableSeats: number;
    maxSeats: number;
    price: number;
    status: "ouvert" | "complet" | "annule" | "confirme";
    instructor?: string;
}

export interface FormationFilters {
    category?: FormationCategory;
    level?: FormationLevel;
    mode?: FormationMode;
    duration?: string;
    search?: string;
    tags?: string[];
}

export interface FormationCategoryInfo {
    id: FormationCategory;
    name: string;
    description: string;
    icon: string;
    color: string;
}
