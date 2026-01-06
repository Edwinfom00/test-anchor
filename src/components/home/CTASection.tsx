import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
    return (
        <section className="section bg-primary text-white">
            <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold">
                        Accompagner la performance de vos équipes et de votre organisation
                    </h2>
                    <p className="text-lg text-white/90">
                        Formations innovantes, conseil stratégique, excellence opérationnelle.
                        ANCHOR, votre partenaire pour relever les défis de demain
                    </p>
                    <Button asChild size="lg" variant="secondary">
                        <Link href="/contact">
                            Contactez-nous
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
