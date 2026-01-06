import { CheckCircle2 } from "lucide-react";

const features = [
    "Optimisation des processus",
    "Maîtrise des risques",
    "Excellence opérationnelle",
];

export function AboutSection() {
    return (
        <section className="section bg-background">
            <div className="container-custom">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold">
                        ANCHOR : Votre partenaire vers l'excellence
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        pour la maîtrise des risques
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-6">
                    <p className="text-lg text-center">
                        <strong className="text-primary">ANCHOR</strong> est un cabinet de conseil et de formation spécialisé dans l'
                        <strong>amélioration de la performance</strong> des organisations. Nous accompagnons les entreprises avec{" "}
                        <strong>des formations innovantes</strong>, des solutions sur-mesure et un accompagnement expert, pour optimiser leurs processus,
                        maîtriser les risques et atteindre l'excellence opérationnelle.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 pt-8">
                        {features.map((feature) => (
                            <div key={feature} className="flex items-start space-x-3 p-4 rounded-lg bg-muted/50">
                                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                                <p className="font-medium">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
