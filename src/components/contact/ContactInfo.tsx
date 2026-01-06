import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Clock, Facebook, Linkedin } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";

const contactMethods = [
    {
        icon: Mail,
        title: "Email",
        value: siteConfig.contact.email,
        href: `mailto:${siteConfig.contact.email}`,
    },
    {
        icon: Phone,
        title: "Téléphone",
        value: siteConfig.contact.phone,
        href: `tel:${siteConfig.contact.phone}`,
    },
    {
        icon: MapPin,
        title: "Adresse",
        value: siteConfig.contact.address,
        href: "#",
    },
];

const businessHours = [
    { day: "Lundi - Vendredi", hours: "8h00 - 17h00" },
    { day: "Samedi", hours: "9h00 - 13h00" },
    { day: "Dimanche", hours: "Fermé" },
];

const socialLinks = [
    {
        name: "Facebook",
        icon: Facebook,
        href: siteConfig.social.facebook,
    },
    {
        name: "LinkedIn",
        icon: Linkedin,
        href: siteConfig.social.linkedin,
    },
];

export function ContactInfo() {
    return (
        <div className="space-y-6">
            {/* Informations de contact */}
            <Card>
                <CardHeader>
                    <CardTitle>Nos coordonnées</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {contactMethods.map((method, index) => (
                        <Link
                            key={index}
                            href={method.href}
                            className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
                        >
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <method.icon className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <div className="font-medium">{method.title}</div>
                                <div className="text-sm text-muted-foreground">{method.value}</div>
                            </div>
                        </Link>
                    ))}
                </CardContent>
            </Card>

            {/* Horaires */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Horaires d'ouverture
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {businessHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between items-center">
                            <span className="text-sm font-medium">{schedule.day}</span>
                            <span className="text-sm text-muted-foreground">{schedule.hours}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Réseaux sociaux */}
            <Card>
                <CardHeader>
                    <CardTitle>Suivez-nous</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-4">
                        {socialLinks.map((social, index) => (
                            <Link
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                            >
                                <social.icon className="h-5 w-5" />
                                <span className="sr-only">{social.name}</span>
                            </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Message d'information */}
            <Card className="bg-muted/50">
                <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">Temps de réponse :</strong> Nous nous engageons
                        à répondre à toutes les demandes dans un délai de 24 à 48 heures ouvrées.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
