import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />

            <div className="container-custom relative">
                <div className="flex flex-col items-center justify-center min-h-[600px] text-center space-y-8 py-20">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold max-w-4xl text-balance">
                        Développez le Leadership de Demain
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 max-w-2xl text-balance">
                        Formations stratégiques pour cadres, managers et dirigeants engagés dans la transformation de leur organisation
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button asChild size="lg" variant="secondary">
                            <Link href="/formations">
                                Découvrir nos formations
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                            <Link href="/contact">
                                Demander un devis
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
