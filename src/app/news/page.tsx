import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "Actualités",
    description: "Restez informé des dernières actualités d'ANCHOR : nouvelles formations, certifications, événements et actualités du secteur QHSE.",
};

// Données temporaires - à remplacer par une vraie base de données
const newsArticles = [
    {
        id: "1",
        title: "Nouvelle certification ISO 27001:2022 disponible",
        excerpt: "ANCHOR propose désormais la formation Lead Implementer ISO 27001:2022 pour la sécurité de l'information.",
        category: "Certifications",
        date: "2026-01-15",
        readTime: "5 min",
        featured: true,
    },
    {
        id: "2",
        title: "Partenariat avec Bureau Veritas",
        excerpt: "ANCHOR renforce son expertise avec un nouveau partenariat stratégique avec Bureau Veritas.",
        category: "Partenariats",
        date: "2026-01-10",
        readTime: "3 min",
        featured: true,
    },
    {
        id: "3",
        title: "Lancement des formations du samedi",
        excerpt: "Pour répondre à vos besoins, nous proposons désormais des formations les samedis.",
        category: "Formations",
        date: "2026-01-05",
        readTime: "4 min",
    },
    {
        id: "4",
        title: "Bilan 2025 : 500+ professionnels formés",
        excerpt: "Retour sur une année exceptionnelle avec plus de 500 professionnels formés et certifiés.",
        category: "Bilan",
        date: "2025-12-20",
        readTime: "6 min",
    },
];

export default function NewsPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

                <div className="container-custom relative">
                    <div className="py-16 md:py-20 max-w-4xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Actualités
                        </h1>
                        <p className="text-lg md:text-xl text-white/90">
                            Restez informé des dernières nouvelles d'ANCHOR : formations, certifications,
                            événements et actualités du secteur QHSE.
                        </p>
                    </div>
                </div>
            </section>

            {/* Articles en vedette */}
            <section className="section bg-background">
                <div className="container-custom">
                    <div className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            À la une
                        </h2>
                        <p className="text-muted-foreground">
                            Les dernières actualités importantes
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {newsArticles.filter(article => article.featured).map((article) => (
                            <Card key={article.id} className="group hover:shadow-lg transition-all">
                                <CardHeader>
                                    <div className="flex items-center gap-2 mb-3">
                                        <Badge>{article.category}</Badge>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <Calendar className="h-4 w-4 mr-1" />
                                            {new Date(article.date).toLocaleDateString('fr-FR', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric'
                                            })}
                                        </div>
                                    </div>
                                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                                        {article.title}
                                    </CardTitle>
                                    <CardDescription className="text-base">{article.excerpt}</CardDescription>
                                </CardHeader>
                                <CardFooter className="flex justify-between items-center">
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4 mr-1" />
                                        {article.readTime} de lecture
                                    </div>
                                    <Button asChild variant="ghost" className="group-hover:text-primary">
                                        <Link href={`/news/${article.id}`}>
                                            Lire la suite
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>

                    {/* Tous les articles */}
                    <div className="mb-12">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">
                            Toutes les actualités
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {newsArticles.map((article) => (
                            <Card key={article.id} className="group hover:shadow-lg transition-all">
                                <CardHeader>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="secondary">{article.category}</Badge>
                                    </div>
                                    <CardTitle className="group-hover:text-primary transition-colors">
                                        {article.title}
                                    </CardTitle>
                                    <CardDescription>{article.excerpt}</CardDescription>
                                </CardHeader>
                                <CardFooter className="flex flex-col items-start gap-3">
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground w-full">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-1" />
                                            {new Date(article.date).toLocaleDateString('fr-FR', {
                                                day: 'numeric',
                                                month: 'short'
                                            })}
                                        </div>
                                        <div className="flex items-center">
                                            <Clock className="h-4 w-4 mr-1" />
                                            {article.readTime}
                                        </div>
                                    </div>
                                    <Button asChild variant="ghost" size="sm" className="w-full group-hover:text-primary">
                                        <Link href={`/news/${article.id}`}>
                                            Lire l'article
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section bg-muted/30">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Restez informé
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Inscrivez-vous à notre newsletter pour recevoir nos dernières actualités
                            et offres de formations directement dans votre boîte mail
                        </p>
                        <Button asChild size="lg">
                            <Link href="/contact">
                                S'inscrire à la newsletter
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
