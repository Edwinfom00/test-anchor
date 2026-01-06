"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { Clock, ArrowRight } from "lucide-react";
import { Formation } from "@/types/formation.types";

const ITEMS_PER_PAGE = 10;

interface FormationsListProps {
    formations: Formation[];
    category: string;
    textColorClass: string;
}

export function FormationsList({ formations, category, textColorClass }: FormationsListProps) {
    const [currentPage, setCurrentPage] = useState(1);

    // Calculer le nombre total de pages
    const totalPages = Math.ceil(formations.length / ITEMS_PER_PAGE);

    // Obtenir les formations pour la page actuelle
    const paginatedFormations = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return formations.slice(startIndex, endIndex);
    }, [formations, currentPage]);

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
        <section className="section bg-background">
            <div className="container-custom space-y-8">
                <div className="mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                        {formations.length} formation{formations.length > 1 ? "s" : ""} disponible{formations.length > 1 ? "s" : ""}
                    </h2>
                    <p className="text-muted-foreground">
                        Cliquez sur une formation pour voir les détails complets
                    </p>
                </div>

                {/* Résultats */}
                {formations.length > ITEMS_PER_PAGE && (
                    <div className="text-sm text-muted-foreground">
                        Affichage de {((currentPage - 1) * ITEMS_PER_PAGE) + 1} à {Math.min(currentPage * ITEMS_PER_PAGE, formations.length)} sur {formations.length} formation{formations.length > 1 ? "s" : ""}
                    </div>
                )}

                {/* Grille de formations */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedFormations.map((formation) => (
                        <Card key={formation.id} className="group hover:shadow-lg transition-all">
                            <CardHeader>
                                <div className="flex items-center justify-between mb-2">
                                    <Badge variant="secondary" className={textColorClass}>
                                        {category.toUpperCase()}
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
                                    <Link href={`/formations/${category}/${formation.slug}`}>
                                        Voir les détails
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* Message si aucune formation */}
                {formations.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Aucune formation disponible dans cette catégorie pour le moment.</p>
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
            </div>
        </section>
    );
}
