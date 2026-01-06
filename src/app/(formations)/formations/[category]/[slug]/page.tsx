import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
    ArrowLeft,
    Clock,
    Users,
    Award,
    CheckCircle2,
    BookOpen,
    Target,
    FileText,
    Calendar,
    GraduationCap
} from "lucide-react";
import { getFormationBySlug, allFormations } from "@/data/formations-complete.data";

type Props = {
    params: Promise<{ category: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const formation = getFormationBySlug(slug);

    if (!formation) {
        return {
            title: "Formation non trouvée",
        };
    }

    return {
        title: formation.title,
        description: formation.description,
    };
}

export default async function FormationDetailPage({ params }: Props) {
    const { category, slug } = await params;
    const formation = getFormationBySlug(slug);

    if (!formation || formation.category !== category) {
        notFound();
    }

    // Données par défaut pour les formations TODO: (à enrichir plus tard via CMS)
    const defaultObjectives = [
        "Acquérir les compétences essentielles de la formation",
        "Maîtriser les techniques et méthodes enseignées",
        "Obtenir une certification reconnue",
        "Appliquer les connaissances en situation réelle",
    ];

    const defaultPrerequisites = [
        "Aucun prérequis spécifique",
        "Motivation et engagement dans la formation",
    ];

    const objectives = formation.objectives || defaultObjectives;
    const prerequisites = formation.prerequisites || defaultPrerequisites;
    const program = formation.program || [];

    // Informations complémentaires
    const maxParticipants = 15;
    const targetAudience = "Professionnels du secteur, managers, responsables";
    const priceInfo = "Sur devis - Contactez-nous pour un tarif personnalisé";

    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

                <div className="container-custom relative">
                    <div className="py-16 md:py-20">
                        <Button asChild variant="ghost" className="mb-6 text-white hover:bg-white/10">
                            <Link href={`/formations/${category}`}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Retour à {category}
                            </Link>
                        </Button>

                        <div className="max-w-4xl">
                            <Badge variant="secondary" className="mb-4">
                                {category.toUpperCase()}
                            </Badge>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                                {formation.title}
                            </h1>
                            <p className="text-lg md:text-xl text-white/90 mb-6">
                                {formation.description}
                            </p>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-5 w-5" />
                                    <span>{formation.duration}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-5 w-5" />
                                    <span>Max. {maxParticipants} participants</span>
                                </div>
                                {formation.certification && (
                                    <div className="flex items-center gap-2">
                                        <Award className="h-5 w-5" />
                                        <span>{formation.certification}</span>
                                    </div>
                                )}
                                {formation.level && (
                                    <div className="flex items-center gap-2">
                                        <GraduationCap className="h-5 w-5" />
                                        <span className="capitalize">{formation.level}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section bg-background">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left Column - Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Objectifs */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Target className="h-5 w-5 text-primary" />
                                        Objectifs de la formation
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        {objectives.map((objective, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                                <span>{objective}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Programme */}
                            {program.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <BookOpen className="h-5 w-5 text-primary" />
                                            Programme détaillé
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        {program.map((module, index) => (
                                            <div key={index}>
                                                <h3 className="font-semibold text-lg mb-3">{module.title}</h3>
                                                <ul className="space-y-2 ml-4">
                                                    {module.topics.map((topic, topicIndex) => (
                                                        <li key={topicIndex} className="flex items-start gap-2">
                                                            <span className="text-primary mt-1">•</span>
                                                            <span className="text-muted-foreground">{topic}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                                {index < program.length - 1 && (
                                                    <Separator className="mt-4" />
                                                )}
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Prérequis */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-primary" />
                                        Prérequis
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {prerequisites.map((prerequisite, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <CheckCircle2 className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                                                <span>{prerequisite}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>

                            {/* Modes de formation */}
                            {formation.mode && formation.mode.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Modes de formation disponibles</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {formation.mode.map((mode, index) => (
                                                <Badge key={index} variant="outline" className="capitalize">
                                                    {mode}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        {/* Right Column - Sidebar */}
                        <div className="space-y-6">
                            {/* Informations clés */}
                            <Card className="sticky top-24">
                                <CardHeader>
                                    <CardTitle>Informations clés</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Durée</div>
                                        <div className="font-semibold">{formation.duration}</div>
                                    </div>
                                    <Separator />
                                    {formation.level && (
                                        <>
                                            <div>
                                                <div className="text-sm text-muted-foreground mb-1">Niveau</div>
                                                <div className="font-semibold capitalize">{formation.level}</div>
                                            </div>
                                            <Separator />
                                        </>
                                    )}
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Public cible</div>
                                        <div className="font-semibold">{targetAudience}</div>
                                    </div>
                                    <Separator />
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Tarif</div>
                                        <div className="font-semibold text-primary">{formation.price || priceInfo}</div>
                                    </div>
                                    {formation.certification && (
                                        <>
                                            <Separator />
                                            <div>
                                                <div className="text-sm text-muted-foreground mb-1">Certification</div>
                                                <div className="font-semibold">{formation.certification}</div>
                                            </div>
                                        </>
                                    )}
                                    <Separator />
                                    <div className="space-y-3 pt-2">
                                        <Button asChild className="w-full" size="lg">
                                            <Link href={`/contact?formation=${slug}`}>
                                                <Calendar className="mr-2 h-5 w-5" />
                                                S'inscrire
                                            </Link>
                                        </Button>
                                        <Button asChild variant="outline" className="w-full">
                                            <Link href="/contact">
                                                Demander un devis
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section bg-muted/30">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Besoin de plus d'informations ?
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Notre équipe est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre projet de formation
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild size="lg">
                                <Link href="/contact">
                                    Contactez-nous
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <Link href="/formations">
                                    Voir toutes les formations
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

// Générer les pages statiques pour toutes les formations
export async function generateStaticParams() {
    return allFormations.map((formation) => ({
        category: formation.category,
        slug: formation.slug,
    }));
}
