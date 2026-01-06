/**
 * Configuration du thème et design tokens
 * Charte graphique ANCHOR : moderne, professionnel, corporate, tech
 */

export const themeConfig = {
    colors: {

        primary: {
            DEFAULT: "#0B5ED7",
            light: "#5DA9E9",
            dark: "#084298",
        },


        neutral: {
            white: "#FFFFFF",
            black: "#1F2937",
            gray: {
                50: "#F9FAFB",
                100: "#F3F4F6",
                200: "#E5E7EB",
                300: "#D1D5DB",
                400: "#9CA3AF",
                500: "#6B7280",
                600: "#4B5563",
                700: "#374151",
                800: "#1F2937",
                900: "#111827",
            },
        },


        accent: {
            DEFAULT: "#F59E0B",
            light: "#FCD34D",
            dark: "#D97706",
        },


        semantic: {
            success: "#10B981",
            warning: "#F59E0B",
            error: "#EF4444",
            info: "#3B82F6",
        },
    },


    typography: {
        fontFamily: {
            sans: ["Inter", "system-ui", "sans-serif"],
            heading: ["Poppins", "Inter", "sans-serif"],
        },
        fontSize: {
            xs: "0.75rem",      // 12px
            sm: "0.875rem",     // 14px
            base: "1rem",       // 16px
            lg: "1.125rem",     // 18px
            xl: "1.25rem",      // 20px
            "2xl": "1.5rem",    // 24px
            "3xl": "1.875rem",  // 30px
            "4xl": "2.25rem",   // 36px
            "5xl": "3rem",      // 48px
            "6xl": "3.75rem",   // 60px
        },
    },


    spacing: {
        section: {
            sm: "3rem",
            md: "5rem",
            lg: "7rem",
        },
        container: {
            padding: "1rem",
            maxWidth: "1280px",
        },
    },


    effects: {
        borderRadius: {
            sm: "0.375rem",   // 6px
            md: "0.5rem",     // 8px
            lg: "0.75rem",    // 12px
            xl: "1rem",       // 16px
        },
        boxShadow: {
            sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
            md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
            xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
        },
    },

    // Transitions
    transitions: {
        fast: "150ms",
        base: "200ms",
        slow: "300ms",
    },
} as const;
