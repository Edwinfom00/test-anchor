import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Heart, Award, Users, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
    title: "À propos",
    description: "Découvrez ANCHOR, votre partenaire pour l'excellence en formations QHSE, audits et certifications ISO.",
};

const values = [
    {
        icon: Heart,
        title: "Écoute Client",
        description: "Nous restons à l'écoute de nos clients afin de répondre à leurs exigences spécifiques.",
    },
    {
        icon: Award,
        title: "Excellence",
        description: "Nous visons l'excellence dans chaque formation et accompagnement que nous proposons.",
    },
    {
        icon: Users,
        title: "Compétence",
        description: "Au-delà des normes, ce sont des personnes compétentes qui font la différence.",
    },
    {
        icon: TrendingUp,
        title: "Innovation",
        description: "Nous innovons constamment pour fournir les meilleurs cours pédagogiques et pratiques.",
    },
];

const stats = [
    { value: "10+", label: "Années d'expérience" },
    { value: "500+", label: "Entreprises accompagnées" },
    { value: "50+", label: "Formations disponibles" },
    { value: "95%", label: "Taux de satisfaction" },
];

const expertises = [
    {
        title: "Audits & Certifications",
        description: "Audits QHSE, certifications ISO (9001, 14001, 45001, 22000, 27001)",
    },
    {
        title: "Formations Professionnelles",
        description: "Formations Onshore, Offshore et QHSE dispensées par des experts certifiés",
    },
    {
        title: "Lean Six Sigma",
        description: "Yellow Belt, Green Belt et Black Belt pour l'amélioration continue",
    },
    {
        title: "Management de Projets",
        description: "Certifications PMI (PMP) et gestion de projets complexes",
    },
    {
        title: "Excellence Opérationnelle",
        description: "Accompagnement vers des standards élevés de qualité et d'efficience",
    },
    {
        title: "Maîtrise des Risques",
        description: "Identification, évaluation et stratégies de gestion des risques",
    },
];

export default function AboutPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

                <div className="container-custom relative">
                    <div className="py-16 md:py-20 max-w-4xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            À propos d'ANCHOR
                        </h1>
                        <p className="text-lg md:text-xl text-white/90">
                            Votre partenaire de confiance pour l'excellence en formations QHSE,
                            audits, certifications ISO et management de projets au Cameroun, en Afrique et dans le monde.
                        </p>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="section bg-background">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Qui sommes-nous ?
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                <strong className="text-primary">ANCHOR</strong> est une entreprise spécialisée dans les audits,
                                certifications en QHSE (ISO), Lean Six Sigma (Yellow, Green et Black Belt), Management des projets PMI (PMP),
                                la maîtrise des risques et l'excellence opérationnelle. Nous accompagnons les entreprises à respecter les normes
                                de qualité, de sécurité, de protection de l'environnement et de responsabilité sociale des petites, moyennes,
                                et grandes entreprises au Cameroun, en Afrique et dans le monde.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="section bg-muted/30">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* Vision */}
                        <Card className="border-2 border-primary/20">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                                    <Eye className="h-6 w-6 text-primary" />
                                </div>
                                <CardTitle className="text-2xl">Notre Vision</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    ANCHOR a pour vision d'être l'entreprise de référence dans les formations QHSE en on/offshore,
                                    dans les audits, les certifications QHSE et Management des Projets au Cameroun et faire partie
                                    des meilleurs en Afrique et dans le monde. Tout en offrant des services de qualité, au respect
                                    des normes, réglementations et techniques, en s'assurant la montée en compétence et la performance
                                    durable des organisations.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Mission */}
                        <Card className="border-2 border-accent/20">
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                                    <Target className="h-6 w-6 text-accent" />
                                </div>
                                <CardTitle className="text-2xl">Notre Mission</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    Notre mission consiste à innover et à fournir les meilleurs cours pédagogiques et pratiques,
                                    tout en respectant les normes internationales, d'accompagner nos clients dans la mise en œuvre
                                    et le maintien de leurs systèmes de management, afin de minimiser les risques, d'améliorer et
                                    de développer leurs compétences et leurs performances.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Nos Valeurs */}
            <section className="section bg-background">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Nos Valeurs
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Les principes qui guident notre action au quotidien
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {values.map((value, index) => (
                            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <value.icon className="h-8 w-8 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl">{value.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Nos Expertises */}
            <section className="section bg-muted/30">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Nos Expertises
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Des domaines d'excellence pour accompagner votre croissance
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {expertises.map((expertise, index) => (
                            <Card key={index} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <CardTitle className="text-lg">{expertise.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{expertise.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistiques */}
            <section className="section bg-primary text-white">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            ANCHOR en chiffres
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                                <p className="text-white/90">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
