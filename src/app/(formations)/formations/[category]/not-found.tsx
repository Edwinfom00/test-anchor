import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, BookOpen } from "lucide-react";

export default function CategoryNotFound() {
    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-background">
            <div className="container-custom">
                <div className="max-w-2xl mx-auto text-center space-y-8 py-16">
                    <div className="space-y-4">
                        <div className="text-6xl md:text-7xl font-bold text-primary">404</div>
                        <h1 className="text-3xl md:text-4xl font-bold">
                            Catégorie non trouvée
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            La catégorie de formation que vous recherchez n'existe pas.
                            Découvrez nos formations disponibles ci-dessous.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg">
                            <Link href="/formations">
                                <BookOpen className="mr-2 h-5 w-5" />
                                Voir toutes les formations
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/">
                                <Home className="mr-2 h-5 w-5" />
                                Retour à l'accueil
                            </Link>
                        </Button>
                    </div>

                    <div className="pt-8">
                        <p className="text-sm text-muted-foreground">
                            Catégories disponibles :{" "}
                            <Link href="/formations/onshore" className="text-primary hover:underline font-medium">
                                Onshore
                            </Link>
                            {", "}
                            <Link href="/formations/offshore" className="text-primary hover:underline font-medium">
                                Offshore
                            </Link>
                            {", "}
                            <Link href="/formations/qhse" className="text-primary hover:underline font-medium">
                                QHSE
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
