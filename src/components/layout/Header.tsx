"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/config/site.config";
import { mainNavigation } from "@/config/navigation.config";
import { cn } from "@/lib/utils";

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Fonction pour vérifier si un lien est actif
    const isActive = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }
        return pathname.startsWith(href);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container-custom flex h-20 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <Image
                        src={siteConfig.logo.main}
                        alt={siteConfig.name}
                        width={180}
                        height={50}
                        className="h-12 w-auto"
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-8">
                    {mainNavigation.map((item) => {
                        const active = isActive(item.href);

                        if (item.children) {
                            return (
                                <NavigationMenu key={item.label}>
                                    <NavigationMenuList>
                                        <NavigationMenuItem>
                                            <NavigationMenuTrigger
                                                className={cn(
                                                    "transition-colors",
                                                    active && "text-primary font-semibold"
                                                )}
                                            >
                                                {item.label}
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                                                    {item.children.map((child) => (
                                                        <li key={child.href}>
                                                            <NavigationMenuLink asChild>
                                                                <Link
                                                                    href={child.href}
                                                                    className={cn(
                                                                        "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                                                                        isActive(child.href) && "bg-accent/50"
                                                                    )}
                                                                >
                                                                    <div className="text-sm font-medium leading-none">
                                                                        {child.label}
                                                                    </div>
                                                                    {child.description && (
                                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                                            {child.description}
                                                                        </p>
                                                                    )}
                                                                </Link>
                                                            </NavigationMenuLink>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </NavigationMenuContent>
                                        </NavigationMenuItem>
                                    </NavigationMenuList>
                                </NavigationMenu>
                            );
                        }

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary relative",
                                    active ? "text-primary font-semibold" : "text-foreground"
                                )}
                            >
                                {item.label}
                                {active && (
                                    <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-primary" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* CTA Button */}
                <div className="hidden lg:flex items-center space-x-4">
                    <Button asChild>
                        <Link href="/contact">Demander un devis</Link>
                    </Button>
                </div>

                {/* Mobile Menu */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="lg:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                        <SheetHeader>
                            <SheetTitle>ANCHOR</SheetTitle>
                        </SheetHeader>
                        <nav className="flex flex-col space-y-4 mt-8">
                            {mainNavigation.map((item) => {
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "text-lg font-medium transition-colors",
                                            active ? "text-primary font-semibold" : "text-foreground"
                                        )}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                            <Button asChild className="mt-4">
                                <Link href="/contact" onClick={() => setIsOpen(false)}>
                                    Demander un devis
                                </Link>
                            </Button>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
