import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Ship, Shield, ArrowRight } from "lucide-react";

const formationCategories = [
    {
        id: "onshore",
        title: "Formations Onshore",
        description: "Analyse et amélioration des flux de travail pour une performance accrue",
        icon: Building2,
        href: "/formations/onshore",
        color: "text-primary",
    },
    {
        id: "offshore",
        title: "Formations Offshore",
        description: "Identification, évaluation et mise en œuvre de stratégies efficaces de gestion des risques",
        icon: Ship,
        href: "/formations/offshore",
        color: "text-primary-light",
    },
    {
        id: "qhse",
        title: "Formations QHSE",
        description: "Accompagnement vers des standards élevés de qualité et d'efficience",
        icon: Shield,
        href: "/formations/qhse",
        color: "text-accent",
    },
];

export function FormationsSection() {
    return (
        <section className="section bg-muted/30">
            <div className="container-custom">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold">
                        Nos Formations
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Nos formations, conçues par des <strong>experts certifiés et expérimentés</strong>,
                        couvrent des thématiques clés pour votre développement professionnel
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {formationCategories.map((category) => (
                        <Card key={category.id} className="group hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 ${category.color}`}>
                                    <category.icon className="h-6 w-6" />
                                </div>
                                <CardTitle>{category.title}</CardTitle>
                                <CardDescription>{category.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button asChild variant="ghost" className="group-hover:text-primary">
                                    <Link href={category.href}>
                                        En savoir plus
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Button asChild size="lg">
                        <Link href="/formations">
                            Voir toutes nos formations
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
