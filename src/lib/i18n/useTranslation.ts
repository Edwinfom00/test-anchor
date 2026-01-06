"use client";

import { translations } from "./translations";
import { Locale } from "@/config/site.config";

export function useTranslation(locale: Locale = "fr") {
    const t = (key: string): string => {
        const keys = key.split(".");
        let value: any = translations[locale];

        for (const k of keys) {
            value = value?.[k];
        }

        return value || key;
    };

    return { t, locale };
}
