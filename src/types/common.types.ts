/**
 * Types communs utilisés dans toute l'application
 */

export interface NavLink {
    label: string;
    href: string;
    children?: NavLink[];
}

export interface ContactForm {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
}

export interface InscriptionForm extends ContactForm {
    formationId: string;
    sessionId?: string;
    participants?: number;
    billingAddress?: string;
    specialRequests?: string;
}

export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
    rating: number;
    image?: string;
    date: Date;
}

export interface Partner {
    id: string;
    name: string;
    logo: string;
    website?: string;
    category?: string;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    publishedAt: Date;
    updatedAt?: Date;
    image?: string;
    category: string;
    tags: string[];
    featured?: boolean;
}

export interface SEOMetadata {
    title: string;
    description: string;
    keywords?: string[];
    ogImage?: string;
    canonical?: string;
}
