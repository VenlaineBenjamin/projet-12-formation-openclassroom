import daisyui from "daisyui";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                // --- Anciennes couleurs, remappées sur « Clair et chaleureux » ---
                // (les noms ne changent pas : aucun composant à modifier)
                primary: "#2470b3", // bleu doux (était #ADD8E6)
                secondary: "#f59a5c", // orange tendre (était #40E0D0)
                link: "#1d4e79", // bleu foncé des liens (était #000080)
                complementary: "#d95f1f", // orange terracotta (était #FF7F50)
                "complementary-deep": "#b94a12",
                "complementary-soft": "#f59a5c",

                // --- Nouvelle palette « Clair et chaleureux » (maquette) ---
                cream: "#fdf8f1", // fond clair
                surface: "#fffdf9", // fond des cartes (clair)
                "surface-2": "#eaf4fc", // bleu ciel très pâle
                ink: "#2b3a4a", // texte (clair)
                muted: "#5a6c7d", // texte secondaire (clair)
                line: "#eee0cf", // bordures (clair)
                blue: "#2470b3",
                chip: "#d9edfb",
                "chip-ink": "#1d4e79",
                peach: "#ffe8d6",
                "peach-ink": "#8a3d10",
                footer: "#fbeedd",

                // --- Variante sombre chaude (brun, pas noir) ---
                "dark-bg": "#201914",
                "dark-surface": "#2b211a",
                "dark-surface-2": "#372a20",
                "dark-ink": "#f7ead9",
                "dark-muted": "#cdb69f",
                "dark-line": "#4a382a",
                "dark-blue": "#8ec9f2",
                "dark-chip": "#2c4258",
                "dark-chip-ink": "#cfe8fb",
                "dark-peach": "#453122",
                "dark-peach-ink": "#ffd9b8",
            },
            fontFamily: {
                body: ["Public Sans", "system-ui", "sans-serif"],
                title: ["Bricolage Grotesque", "sans-serif"],
                nav: ["Public Sans", "system-ui", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            boxShadow: {
                soft: "0 8px 28px rgba(180, 110, 60, 0.10)", // ombre douce, maquette
                warm: "0 18px 44px rgba(180, 110, 60, 0.14)", // ombre des cartes
                white: "0 4px 6px rgba(255, 255, 255, 0.3)", // Ombre blanche pour le mode sombre
                light: "0 4px 6px rgba(0, 0, 0, 0.5)", // Ombre légère pour le mode clair
            },
            borderRadius: {
                card: "28px", // cartes Compétences, maquette
                project: "32px", // cartes Projets, maquette
                pill: "999px", // boutons, filtres, tags
            },
            keyframes: {
                animatedgradient: {
                    "0%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                    "100%": { backgroundPosition: "0% 50%" },
                },
            },
            backgroundSize: {
                "300%": "300%",
            },
            animation: {
                gradient: "animatedgradient 6s ease infinite alternate",
            },
        },
    },
    daisyui: {
        // On garde les noms de thèmes « corporate » (clair) et « synthwave »
        // (sombre) : le bouton de bascule du site continue de marcher sans
        // rien changer. Seules leurs couleurs deviennent chaudes.
        darkTheme: "synthwave",
        themes: [
            {
                corporate: {
                    primary: "#2470b3",
                    secondary: "#f59a5c",
                    accent: "#d95f1f",
                    neutral: "#2b3a4a",
                    "base-100": "#fffdf9", // fond des cartes
                    "base-200": "#fdf8f1", // fond de la page
                    "base-300": "#eaf4fc", // bleu ciel très pâle
                    info: "#2470b3",
                    success: "#15803d",
                    warning: "#d95f1f",
                    error: "#dc2626",
                    "--rounded-box": "28px",
                    "--rounded-btn": "999px",
                    "--rounded-badge": "999px",
                },
            },
            {
                synthwave: {
                    primary: "#8ec9f2",
                    secondary: "#f59a5c",
                    accent: "#f59a5c",
                    neutral: "#f7ead9",
                    "base-100": "#2b211a", // fond des cartes (brun chaud)
                    "base-200": "#201914", // fond de la page (brun chaud)
                    "base-300": "#372a20",
                    info: "#8ec9f2",
                    success: "#4ade80",
                    warning: "#f59a5c",
                    error: "#f87171",
                    "--rounded-box": "28px",
                    "--rounded-btn": "999px",
                    "--rounded-badge": "999px",
                },
            },
        ],
    },
    plugins: [daisyui, tailwindcssAnimate], // Utilise les plugins importés
};
