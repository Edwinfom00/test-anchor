import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { footerNavigation } from "@/config/navigation.config";

const socialLinks = [
    { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
    { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
];

const contactInfo = [
    { icon: Mail, text: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { icon: Phone, text: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phone}` },
    { icon: MapPin, text: siteConfig.contact.address, href: "#" },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-black text-neutral-white">
            <div className="container-custom">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-block">
                            <Image
                                src={siteConfig.logo.white}
                                alt={siteConfig.name}
                                width={150}
                                height={40}
                                className="h-10 w-auto brightness-0 invert"
                            />
                        </Link>
                        <p className="text-sm text-neutral-gray-400">
                            {siteConfig.description}
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    className="text-neutral-gray-400 hover:text-primary-light transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-heading font-semibold mb-4">Entreprise</h3>
                        <ul className="space-y-2">
                            {footerNavigation.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-gray-400 hover:text-primary-light transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Formations Links */}
                    <div>
                        <h3 className="font-heading font-semibold mb-4">Formations</h3>
                        <ul className="space-y-2">
                            {footerNavigation.formations.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-neutral-gray-400 hover:text-primary-light transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-heading font-semibold mb-4">Contact</h3>
                        <ul className="space-y-3">
                            {contactInfo.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        href={item.href}
                                        className="flex items-start space-x-2 text-sm text-neutral-gray-400 hover:text-primary-light transition-colors"
                                    >
                                        <item.icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                                        <span>{item.text}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-neutral-gray-800 py-6">
                    <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
                        <p className="text-sm text-neutral-gray-400">
                            © {currentYear} {siteConfig.name}. Tous droits réservés.
                        </p>
                        <div className="flex space-x-6">
                            {footerNavigation.legal.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm text-neutral-gray-400 hover:text-primary-light transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
