import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    CheckCircle2,
    Shield,
    Users,
    FileCheck,
    TrendingUp,
    Award,
    Target,
    ClipboardCheck,
    BookOpen,
    Lightbulb
} from "lucide-react";

export const metadata: Metadata = {
    title: "Accompagnement à la Certification | ANCHOR Compétence",
    description: "Accompagnement expert pour vos certifications ISO 22000, HACCP et normes qualité. De l'audit initial à la certification finale.",
};

const certifications = [
    {
        title: "ISO 22000:2018",
        description: "Système de management de la sécurité des denrées alimentaires",
        icon: Shield,
    },
    {
        title: "HACCP",
        description: "Analyse des dangers et maîtrise des points critiques",
        icon: ClipboardCheck,
    },
    {
        title: "ISO 9001",
        description: "Système de management de la qualité",
        icon: Award,
    },
    {
        title: "ISO 14001",
        description: "Système de management environnemental",
        icon: Target,
    },
];

const approachSteps = [
    {
        number: "01",
        title: "Diagnostic Initial",
        description: "Analyse approfondie de vos processus, infrastructures et documentation existante pour identifier les écarts par rapport aux exigences normatives.",
        icon: FileCheck,
    },
    {
        number: "02",
        title: "Plan d'Action Personnalisé",
        description: "Élaboration d'une feuille de route adaptée à votre contexte, vos ressources et vos objectifs de certification.",
        icon: Target,
    },
    {
        number: "03",
        title: "Mise en Œuvre",
        description: "Accompagnement opérationnel dans le déploiement des procédures, la formation des équipes et la mise en conformité.",
        icon: Users,
    },
    {
        number: "04",
        title: "Audit Blanc",
        description: "Simulation d'audit de certification pour valider la conformité et corriger les derniers points avant l'audit officiel.",
        icon: ClipboardCheck,
    },
    {
        number: "05",
        title: "Certification",
        description: "Accompagnement lors de l'audit de certification et suivi post-certification pour garantir le maintien de la conformité.",
        icon: Award,
    },
];

const benefits = [
    {
        title: "Expertise Reconnue",
        description: "Auditeurs IRCA et spécialistes agroalimentaires certifiés",
        icon: Award,
    },
    {
        title: "Approche Pragmatique",
        description: "Solutions adaptées à vos réalités opérationnelles",
        icon: Lightbulb,
    },
    {
        title: "Accompagnement Complet",
        description: "Du diagnostic initial à la certification finale",
        icon: CheckCircle2,
    },
    {
        title: "Transfert de Compétences",
        description: "Formation et autonomisation de vos équipes",
        icon: BookOpen,
    },
    {
        title: "Gain de Temps",
        description: "Processus optimisé pour une certification rapide",
        icon: TrendingUp,
    },
    {
        title: "Conformité Durable",
        description: "Système pérenne et évolutif",
        icon: Shield,
    },
];

export default function CertificationSupportPage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary via-primary-dark to-secondary py-20 md:py-28">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-white">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                                Accompagnement à la Certification
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-white/90">
                                Votre partenaire expert pour obtenir et maintenir vos certifications ISO et HACCP
                            </p>
                            <p className="text-lg mb-8 text-white/80">
                                Garantir la sécurité des denrées alimentaires n'est plus une option mais une obligation stratégique, légale et commerciale. Notre équipe d'auditeurs IRCA et de spécialistes vous accompagne jusqu'à la certification.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button size="lg" variant="secondary" asChild>
                                    <Link href="/contact">Demander un accompagnement</Link>
                                </Button>
                                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white hover:text-primary" asChild>
                                    <Link href="/formations">Voir nos formations</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
                            <Image
                                src="/images/certification-hero.jpg"
                                alt="Accompagnement certification"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications Couvertes */}
            <section className="section bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Certifications Couvertes
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Nous vous accompagnons sur l'ensemble des normes et référentiels de votre secteur
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {certifications.map((cert) => (
                            <Card key={cert.title} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <cert.icon className="h-12 w-12 text-primary mb-4" />
                                    <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
                                    <p className="text-muted-foreground">{cert.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Notre Approche */}
            <section className="section">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Notre Approche en 5 Étapes
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Une méthodologie éprouvée pour garantir votre succès
                        </p>
                    </div>

                    <div className="space-y-8">
                        {approachSteps.map((step, index) => (
                            <div
                                key={step.number}
                                className={`flex flex-col md:flex-row gap-6 items-start ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold">
                                        {step.number}
                                    </div>
                                </div>
                                <Card className="flex-1 hover:shadow-lg transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <step.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                                            <div>
                                                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                                                <p className="text-muted-foreground text-lg">{step.description}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Avantages */}
            <section className="section bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Pourquoi Choisir ANCHOR ?
                        </h2>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                            Des avantages concrets pour votre organisation
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit) => (
                            <Card key={benefit.title} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <benefit.icon className="h-10 w-10 text-primary mb-4" />
                                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                                    <p className="text-muted-foreground">{benefit.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* ISO 22000 Focus */}
            <section className="section">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Focus ISO 22000:2018
                            </h2>
                            <p className="text-lg text-muted-foreground mb-6">
                                La norme ISO 22000:2018, alignée sur les principes HACCP, permet aux acteurs de la chaîne alimentaire d'implémenter un système cohérent, traçable et centré sur la prévention des dangers.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                    <p className="text-muted-foreground">
                                        <strong>Rassurer</strong> les clients, autorités et distributeurs
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                    <p className="text-muted-foreground">
                                        <strong>Structurer</strong> votre organisation pour faire face aux crises
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                    <p className="text-muted-foreground">
                                        <strong>Sécuriser</strong> vos marchés et anticiper les exigences futures
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                                    <p className="text-muted-foreground">
                                        <strong>Intégrer</strong> les réalités de vos processus et de votre culture d'entreprise
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
                            <Image
                                src="/images/iso-22000.jpg"
                                alt="ISO 22000 certification"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="section bg-gradient-to-br from-primary to-secondary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Prêt à Obtenir Votre Certification ?
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
                        Contactez nos experts pour un diagnostic gratuit et un devis personnalisé
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Button size="lg" variant="secondary" asChild>
                            <Link href="/contact">Demander un devis</Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="bg-white/10 text-white border-white hover:bg-white hover:text-primary"
                            asChild
                        >
                            <Link href="/about">En savoir plus</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
