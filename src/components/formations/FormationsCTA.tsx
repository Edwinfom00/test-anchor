import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";

export function FormationsCTA() {
    return (
        <section className="section bg-background">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Télécharger le catalogue */}
                        <div className="p-8 rounded-lg bg-primary text-white">
                            <Download className="h-12 w-12 mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Téléchargez notre catalogue</h3>
                            <p className="text-white/90 mb-6">
                                Accédez à l'ensemble de nos formations en PDF
                            </p>
                            <Button asChild variant="secondary" size="lg">
                                <Link href="/catalogue.pdf" download>
                                    Télécharger le catalogue
                                </Link>
                            </Button>
                        </div>

                        {/* Formation sur mesure */}
                        <div className="p-8 rounded-lg bg-accent text-white">
                            <Mail className="h-12 w-12 mb-4" />
                            <h3 className="text-2xl font-bold mb-2">Formation sur mesure</h3>
                            <p className="text-white/90 mb-6">
                                Besoin d'une formation adaptée à vos besoins spécifiques ?
                            </p>
                            <Button asChild variant="secondary" size="lg">
                                <Link href="/contact">
                                    Contactez-nous
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
