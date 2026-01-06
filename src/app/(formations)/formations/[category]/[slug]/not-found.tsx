import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Search } from "lucide-react";



export default function FormationNotFound() {
    const suggestions = [
        {
            title: "Formations Onshore",
            description: "Sécurité et prévention terrestres",
            href: "/formations/onshore",
        },
        {
            title: "Formations Offshore",
            description: "Opérations maritimes et pétrolières",
            href: "/formations/offshore",
        },
        {
            title: "Formations QHSE",
            description: "Certifications ISO et management",
            href: "/formations/qhse",
        },
    ];

    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-background">
            <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center space-y-8 py-16">
                    <div className="space-y-4">
                        <div className="text-6xl md:text-7xl font-bold text-primary">404</div>
                        <h1 className="text-3xl md:text-4xl font-bold">
                            Formation non trouvée
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            La formation que vous recherchez n&apos;existe pas ou a été supprimée.
                            Explorez nos autres formations ci-dessous.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg">
                            <Link href="/formations">
                                <Search className="mr-2 h-5 w-5" />
                                Rechercher une formation
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/">
                                <ArrowLeft className="mr-2 h-5 w-5" />
                                Retour à l&apos;accueil
                            </Link>
                        </Button>
                    </div>

                    <div className="pt-8">
                        <h3 className="text-xl font-semibold mb-6">Nos catégories de formations</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {suggestions.map((suggestion) => (
                                <Link key={suggestion.href} href={suggestion.href}>
                                    <Card className="group hover:shadow-lg transition-all cursor-pointer h-full">
                                        <CardHeader>
                                            <CardTitle className="group-hover:text-primary transition-colors">
                                                {suggestion.title}
                                            </CardTitle>
                                            <CardDescription>{suggestion.description}</CardDescription>
                                        </CardHeader>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="pt-8 border-t">
                        <p className="text-sm text-muted-foreground">
                            Besoin d&apos;aide ?{" "}
                            <Link href="/contact" className="text-primary hover:underline font-medium">
                                Contactez-nous
                            </Link>
                            {" "}pour trouver la formation qui vous convient.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
