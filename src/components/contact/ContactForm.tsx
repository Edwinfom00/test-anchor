"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send } from "lucide-react";

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // TODO: Implémenter l'envoi du formulaire
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        alert("Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.");
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Envoyez-nous un message</CardTitle>
                <CardDescription>
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="firstName">Prénom *</Label>
                            <Input id="firstName" name="firstName" required placeholder="Votre prénom" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName">Nom *</Label>
                            <Input id="lastName" name="lastName" required placeholder="Votre nom" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" name="email" type="email" required placeholder="votre.email@exemple.com" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
                        <Input id="phone" name="phone" type="tel" placeholder="+237 XXX XXX XXX" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="company">Entreprise</Label>
                        <Input id="company" name="company" placeholder="Nom de votre entreprise" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subject">Sujet *</Label>
                        <Select name="subject" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez un sujet" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="formation">Demande de formation</SelectItem>
                                <SelectItem value="devis">Demande de devis</SelectItem>
                                <SelectItem value="certification">Certification / Audit</SelectItem>
                                <SelectItem value="information">Demande d'information</SelectItem>
                                <SelectItem value="autre">Autre</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                            id="message"
                            name="message"
                            required
                            placeholder="Décrivez votre besoin..."
                            rows={6}
                        />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>Envoi en cours...</>
                        ) : (
                            <>
                                <Send className="mr-2 h-5 w-5" />
                                Envoyer le message
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
