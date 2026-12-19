import { useTranslation } from "react-i18next";
import { GrDocumentPdf } from "react-icons/gr";

// Le CV est dans public/ : il est servi à la racine du site,
// on le référence par son URL, sans l'importer (Vite ne permet
// pas d'importer les fichiers du dossier public).
const pdfCV = "/Mon-nouveau-CV.pdf";

// Correctifs du 19 décembre 2026 (deux petits bugs repérés par Benjamin) :
// 1. Le bouton n'était pas arrondi comme les autres : sa classe Tailwind
//    « rounded » (4 px) écrasait le rayon pilule de daisyUI
//    (--rounded-btn : 999 px, défini dans tailwind.config.js), parce que
//    les utilitaires Tailwind passent après les composants daisyUI.
//    Maintenant « rounded-full » : le bouton est une pilule comme
//    PROJECTS / SKILLS / CONTACTS, dans l'en-tête comme dans le menu.
// 2. Le menu burger mobile passait déjà className="w-full max-w-xs" au
//    bouton (BurgerMenu.jsx, ligne 133), mais le composant ignorait
//    cette prop : il restait en w-auto, donc plus étroit que les autres
//    boutons. Maintenant la prop est prise en compte : dans le menu, le
//    bouton fait la même largeur que les autres ; dans l'en-tête, il
//    garde w-auto max-w-full (correctif du 18 décembre : l'icône ne
//    sort plus du bouton).
// Le projet n'utilise pas le paquet « prop-types » (aucun autre composant
// ne valide ses props) : on coupe juste cet avertissement ESLint pour
// cette prop facultative, au lieu d'installer une dépendance pour une
// seule chaîne de caractères. Ce n'est qu'un avertissement de l'éditeur :
// le build (npm run build) ne lance pas ESLint, donc il ne bloquait rien.
// eslint-disable-next-line react/prop-types
export default function PdfDownloadButton({ className = "" }) {
    const { t } = useTranslation();

    // Largeur : celle que l'appelant demande, sinon la largeur
    // automatique du 18 décembre (le bouton s'adapte à son contenu).
    const widthClass = className ? className : "w-auto max-w-full";

    return (
        <>
            <a
                href={pdfCV}
                download="cv-benjamin-verlaine"
                aria-label={t("aria-btn-pdf")} // Accessible label for screen readers
                aria-describedby="cv-description"
                title={t("aria-btn-pdf")}
                className={`inline-flex ${widthClass} items-center justify-center gap-2 px-4 py-2 text-xl font-medium text-center text-white uppercase transition-transform rounded-full btn bg-gradient-to-r from-orange-700 via-yellow-500 to-green-400 gradient element-to-rotate hover:scale-105 focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-black`}
            >
                <span id="cv-description" hidden>
                    Ce fichier est un Curriculum Vitae au format PDF. Taille
                    environ 46 Ko.
                </span>
                <span className="whitespace-nowrap">Curriculum Vitae</span>
                <GrDocumentPdf
                    className="shrink-0 flex-none"
                    size={20}
                    aria-hidden="true"
                />
            </a>
        </>
    );
}
