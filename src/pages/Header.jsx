import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import BurgerMenu from "../components/BurgerMenu";
import myImage from "../images/ma-photo1.webp";

// Header component with navigation and branding
export default function Header() {
    const { t } = useTranslation(); // Hook for i18n translations

    return (
        <header className="flex justify-between items-center h-24 xl:h-32 drop-shadow-xl z-[100]">
            {/* Link to redirect to the homepage */}
            <Link to="/" className="flex items-center">
                {/* Personal image.
                    Correctif du 18 décembre 2026 (vérification en ligne) :
                    la photo (carrée, 128 px, tête tout en haut de l'image)
                    touchait le bord haut de l'écran. Elle est maintenant
                    un peu plus petite que l'en-tête (88 px pour 96 px,
                    120 px pour 128 px) : le lien étant en flex avec
                    items-center, elle est centrée verticalement, avec
                    une petite marge en haut comme en bas. */}
                <img
                    src={myImage}
                    alt={t("alt-photo")} // Accessible alternative text
                    className="hidden h-[88px] pointer-events-none xl:h-[120px] md:block"
                />

                {/* Branding: Name and title */}
                <div className="flex flex-col justify-center ml-4">
                    {/* Name with animated gradient.
                        Correctif du 18 décembre 2026 (vérification en
                        ligne) : avant, le nom utilisait les classes
                        Tailwind from-orange-700 via-yellow-500
                        to-green-400 — le dégradé alternait entre orange
                        et vert-jaune, hors palette chaude. Maintenant,
                        la classe .name-gradient (index.css) : bleu →
                        orange tendre en clair, bleu ciel → pêche en
                        sombre. On garde bg-clip-text, text-transparent
                        et animate-gradient. Ne pas utiliser la classe
                        .gradient ici : elle met un background (raccourci)
                        qui réinitialiserait background-clip. */}
                    <h1
                        className="pb-1 text-3xl font-bold text-transparent xl:text-6xl font-title bg-clip-text name-gradient animate-gradient"
                        role="heading"
                        aria-level="1"
                    >
                        {t("my-name")}
                    </h1>

                    {/* Subtitle / profession */}
                    <h2
                        className="text-md xl:text-2xl font-title"
                        role="heading"
                        aria-level="2"
                    >
                        {t("title")}
                    </h2>
                </div>
            </Link>

            {/* Mobile navigation menu */}
            <BurgerMenu />
        </header>
    );
}
