import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Ship, Shield, ArrowLeft } from "lucide-react";
import { FormationCategory } from "@/types/formation.types";
import { getFormationsByCategory, formationCategories } from "@/data/formations-complete.data";
import { FormationsList } from "@/components/formations/FormationsList";

const categoryIcons = {
    onshore: Building2,
    offshore: Ship,
    qhse: Shield,
};

type Props = {
    params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { category } = await params;
    const categoryInfo = formationCategories.find(c => c.id === category);

    if (!categoryInfo) {
        return {
            title: "Catégorie non trouvée",
        };
    }

    return {
        title: categoryInfo.name,
        description: categoryInfo.description,
    };
}

export default async function CategoryPage({ params }: Props) {
    const { category } = await params;

    const categoryInfo = formationCategories.find(c => c.id === category);

    if (!categoryInfo) {
        notFound();
    }

    const Icon = categoryIcons[category as FormationCategory];
    const formations = getFormationsByCategory(category);

    // Déterminer la couleur de fond selon la catégorie
    const bgColorClass = category === "onshore"
        ? "bg-primary"
        : category === "offshore"
            ? "bg-secondary"
            : "bg-accent";

    const textColorClass = category === "onshore"
        ? "text-primary"
        : category === "offshore"
            ? "text-primary-light"
            : "text-accent";

    return (
        <>
            {/* Hero Section */}
            <section className={`relative ${bgColorClass} text-white overflow-hidden`}>
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

                <div className="container-custom relative">
                    <div className="py-16 md:py-20">
                        <Button asChild variant="ghost" className="mb-6 text-white hover:bg-white/10">
                            <Link href="/formations">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Retour aux formations
                            </Link>
                        </Button>

                        <div className="flex items-start gap-6">
                            <div className="hidden md:flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur">
                                <Icon className="h-10 w-10" />
                            </div>
                            <div className="flex-1">
                                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                                    {categoryInfo.name}
                                </h1>
                                <p className="text-lg md:text-xl text-white/90 max-w-2xl">
                                    {categoryInfo.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Formations List avec Pagination */}
            <FormationsList
                formations={formations}
                category={category}
                textColorClass={textColorClass}
            />

            {/* CTA Section */}
            <section className="section bg-muted/30">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Besoin d'une formation personnalisée ?
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Nous pouvons adapter nos formations à vos besoins spécifiques et à votre contexte professionnel
                        </p>
                        <Button asChild size="lg">
                            <Link href="/contact">
                                Demander un devis personnalisé
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}

export async function generateStaticParams() {
    return [
        { category: "onshore" },
        { category: "offshore" },
        { category: "qhse" },
    ];
}
