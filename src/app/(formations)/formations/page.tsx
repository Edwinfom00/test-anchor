import { Metadata } from "next";
import { FormationsHero } from "@/components/formations/FormationsHero";
import { FormationsCatalog } from "@/components/formations/FormationsCatalog";
import { FormationsStats } from "@/components/formations/FormationsStats";
import { FormationsCTA } from "@/components/formations/FormationsCTA";

export const metadata: Metadata = {
    title: "Nos Formations",
    description: "Découvrez notre catalogue complet de formations QHSE, Onshore et Offshore. Formations certifiantes dispensées par des experts.",
};

export default function FormationsPage() {
    return (
        <>
            <FormationsHero />
            <FormationsStats />
            <FormationsCatalog />
            <FormationsCTA />
        </>
    );
}
