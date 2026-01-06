import { Award, Users, Clock, TrendingUp } from "lucide-react";

const stats = [
    {
        icon: Award,
        value: "50+",
        label: "Formations disponibles",
        color: "text-primary",
    },
    {
        icon: Users,
        value: "1000+",
        label: "Professionnels formés",
        color: "text-primary-light",
    },
    {
        icon: Clock,
        value: "95%",
        label: "Taux de satisfaction",
        color: "text-accent",
    },
    {
        icon: TrendingUp,
        value: "100%",
        label: "Certifications reconnues",
        color: "text-success",
    },
];

export function FormationsStats() {
    return (
        <section className="section bg-background">
            <div className="container-custom">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center space-y-3">
                            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted ${stat.color}`}>
                                <stat.icon className="h-8 w-8" />
                            </div>
                            <div>
                                <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
                                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
