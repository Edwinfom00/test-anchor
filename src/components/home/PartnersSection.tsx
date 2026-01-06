const partners = [
    { name: "AFCO", logo: "/images/partners/afco.png" },
    { name: "CICR", logo: "/images/partners/cicr.png" },
    { name: "EDF", logo: "/images/partners/edf.png" },
    { name: "Bureau Veritas", logo: "/images/partners/veritas.png" },
];

export function PartnersSection() {
    return (
        <section className="section bg-background">
            <div className="container-custom">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold">
                        Nos Références
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                        Nous avons accompagné avec succès de nombreuses entreprises dans divers secteurs :
                        <strong> industrie, agroalimentaire, services, administration publique…</strong> en contribuant
                        à leur <strong>montée en compétences</strong> et à l'atteinte de leurs <strong>objectifs stratégiques</strong>.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                    {partners.map((partner) => (
                        <div key={partner.name} className="flex items-center justify-center p-4">
                            <div className="text-center text-muted-foreground font-medium">
                                {partner.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
