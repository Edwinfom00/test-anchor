import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Search, ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
    const quickLinks = [
        {
            title: "Accueil",
            description: "Retour à la page d'accueil",
            href: "/",
            icon: Home,
        },
        {
            title: "Formations",
            description: "Découvrir nos formations",
            href: "/formations",
            icon: BookOpen,
        },
        {
            title: "Contact",
            description: "Nous contacter",
            href: "/contact",
            icon: Search,
        },
    ];

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-muted/30">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto text-center space-y-8 py-16">
                    {/* Erreur 404 */}
                    <div className="space-y-4">
                        <h1 className="text-8xl md:text-9xl font-bold text-primary">404</h1>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Page non trouvée
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
                            Utilisez les liens ci-dessous pour continuer votre navigation.
                        </p>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button asChild size="lg">
                            <Link href="/">
                                <Home className="mr-2 h-5 w-5" />
                                Retour à l'accueil
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/formations">
                                <BookOpen className="mr-2 h-5 w-5" />
                                Voir les formations
                            </Link>
                        </Button>
                    </div>

                    {/* Liens rapides */}
                    <div className="pt-8">
                        <h3 className="text-xl font-semibold mb-6">Liens rapides</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {quickLinks.map((link) => (
                                <Link key={link.href} href={link.href}>
                                    <Card className="group hover:shadow-lg transition-all cursor-pointer h-full">
                                        <CardHeader>
                                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                                <link.icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <CardTitle className="group-hover:text-primary transition-colors">
                                                {link.title}
                                            </CardTitle>
                                            <CardDescription>{link.description}</CardDescription>
                                        </CardHeader>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Message d'aide */}
                    <div className="pt-8 border-t">
                        <p className="text-sm text-muted-foreground">
                            Si vous pensez qu'il s'agit d'une erreur, n'hésitez pas à{" "}
                            <Link href="/contact" className="text-primary hover:underline font-medium">
                                nous contacter
                            </Link>
                            .
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
