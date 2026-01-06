import { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contactez ANCHOR pour vos besoins en formations QHSE, audits et certifications. Notre équipe est à votre écoute.",
};

export default function ContactPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-linear-to-br from-primary to-primary-dark text-white overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-size-[20px_20px]" />

                <div className="container-custom relative">
                    <div className="py-16 md:py-20 max-w-4xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            Contactez-nous
                        </h1>
                        <p className="text-lg md:text-xl text-white/90">
                            Notre équipe est à votre disposition pour répondre à toutes vos questions
                            et vous accompagner dans vos projets de formation et de certification.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section bg-background">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        <ContactForm />
                        <ContactInfo />
                    </div>
                </div>
            </section>
        </>
    );
}
