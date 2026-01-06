"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { Building2, Ship, Shield, Clock, ArrowRight } from "lucide-react";
import { FormationCategory } from "@/types/formation.types";
import { allFormations } from "@/data/formations-complete.data";

const ITEMS_PER_PAGE = 10;

const categories = [
    {
        id: "all" as const,
        label: "Toutes",
        icon: null,
    },
    {
        id: "onshore" as FormationCategory,
        label: "Onshore",
        icon: Building2,
    },
    {
        id: "offshore" as FormationCategory,
        label: "Offshore",
        icon: Ship,
    },
    {
        id: "qhse" as FormationCategory,
        label: "QHSE",
        icon: Shield,
    },
];

export function FormationsCatalog() {
    const [activeTab, setActiveTab] = useState<FormationCategory | "all">("all");
    const [currentPage, setCurrentPage] = useState(1);

    // Filtrer les formations selon la catégorie active
    const filteredFormations = useMemo(() => {
        return activeTab === "all"
            ? allFormations
            : allFormations.filter(f => f.category === activeTab);
    }, [activeTab]);

    // Calculer le nombre total de pages
    const totalPages = Math.ceil(filteredFormations.length / ITEMS_PER_PAGE);

    // Obtenir les formations pour la page actuelle
    const paginatedFormations = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredFormations.slice(startIndex, endIndex);
    }, [filteredFormations, currentPage]);

    // Réinitialiser la page lors du changement de catégorie
    const handleTabChange = (value: string) => {
        setActiveTab(value as FormationCategory | "all");
        setCurrentPage(1);
    };

    // Générer les numéros de page à afficher
    const getPageNumbers = () => {
        const pages: (number | "ellipsis")[] = [];

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 3) {
                pages.push("ellipsis");
            }

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push("ellipsis");
            }

            pages.push(totalPages);
        }

        return pages;
    };

    return (
        <section className="section bg-muted/30">
            <div className="container-custom">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Catalogue de Formations
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Explorez nos {allFormations.length} formations par catégorie et trouvez celle qui correspond à vos besoins
                    </p>
                </div>

                <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                    <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
                        {categories.map((category) => (
                            <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                                {category.icon && <category.icon className="h-4 w-4" />}
                                {category.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value={activeTab} className="mt-8 space-y-8">
                        {/* Résultats */}
                        {filteredFormations.length > 0 && (
                            <div className="text-sm text-muted-foreground text-center">
                                Affichage de {((currentPage - 1) * ITEMS_PER_PAGE) + 1} à {Math.min(currentPage * ITEMS_PER_PAGE, filteredFormations.length)} sur {filteredFormations.length} formation{filteredFormations.length > 1 ? "s" : ""}
                            </div>
                        )}

                        {/* Grille de formations */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedFormations.map((formation) => (
                                <Card key={formation.id} className="group hover:shadow-lg transition-all">
                                    <CardHeader>
                                        <div className="flex items-start justify-between mb-2">
                                            <Badge variant={formation.featured ? "default" : "secondary"}>
                                                {formation.category.toUpperCase()}
                                            </Badge>
                                            <div className="flex items-center text-sm text-muted-foreground">
                                                <Clock className="h-4 w-4 mr-1" />
                                                {formation.duration}
                                            </div>
                                        </div>
                                        <CardTitle className="group-hover:text-primary transition-colors">
                                            {formation.title}
                                        </CardTitle>
                                        <CardDescription>{formation.description}</CardDescription>
                                    </CardHeader>
                                    <CardFooter>
                                        <Button asChild variant="ghost" className="w-full group-hover:text-primary">
                                            <Link href={`/formations/${formation.category}/${formation.slug}`}>
                                                Voir les détails
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>

                        {/* Message si aucune formation */}
                        {filteredFormations.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground">Aucune formation disponible dans cette catégorie.</p>
                            </div>
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <Pagination>
                                <PaginationContent>
                                    <PaginationItem>
                                        <PaginationPrevious
                                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                            className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                                        />
                                    </PaginationItem>

                                    {getPageNumbers().map((page, index) => (
                                        <PaginationItem key={index}>
                                            {page === "ellipsis" ? (
                                                <PaginationEllipsis />
                                            ) : (
                                                <PaginationLink
                                                    onClick={() => setCurrentPage(page)}
                                                    isActive={currentPage === page}
                                                    className="cursor-pointer"
                                                >
                                                    {page}
                                                </PaginationLink>
                                            )}
                                        </PaginationItem>
                                    ))}

                                    <PaginationItem>
                                        <PaginationNext
                                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                            className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                                        />
                                    </PaginationItem>
                                </PaginationContent>
                            </Pagination>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
}
