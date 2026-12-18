import { useTranslation } from "react-i18next";
import flagFrance from "../images/Ensign_of_France.webp";
import flagUK from "../images/Flag_of_the_United_Kingdom.webp";

const LanguageSwitcher = () => {
    const { t, i18n } = useTranslation();

    // Change the language based on user selection
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    // Render language button with flag and tooltip
    //
    // Correctif du 18 décembre 2026 (vérification en ligne) : avant,
    // le nom de la langue (« Anglais ») était écrit en orange sur le
    // drapeau en image de fond du bouton — presque illisible, en clair
    // comme en sombre. Maintenant, le bouton est une pastille au fond
    // uni (classe .lang-btn dans index.css, couleurs du thème : fond
    // de carte et bordure dédiés, texte encre foncée en clair, crème
    // en sombre) avec le drapeau en petite image à côté du nom.
    // Le bouton n'utilise plus la classe daisyUI btn : la règle sombre
    // [data-theme="synthwave"] .footer-switchers .btn de index.css,
    // qui le visait, a été retirée (elle ne servait plus qu'à lui).
    const renderButton = (lang, tooltip, imageUrl) => (
        <div className="z-10 tooltip" data-tip={tooltip}>
            <button
                onClick={() => changeLanguage(lang)}
                aria-label={tooltip} // Accessibility improvement for screen readers
                className="lang-btn"
            >
                <img src={imageUrl} alt="" aria-hidden="true" />
                {t(lang)} {/* Display the language name */}
            </button>
        </div>
    );

    return (
        <>
            {/* Show French flag button if the current language is not French */}
            {i18n.language !== "fr" &&
                renderButton("fr", t("change-langue"), flagFrance)}

            {/* Show English flag button if the current language is not English */}
            {i18n.language !== "en" &&
                renderButton("en", t("change-langue"), flagUK)}
        </>
    );
};

export default LanguageSwitcher;
