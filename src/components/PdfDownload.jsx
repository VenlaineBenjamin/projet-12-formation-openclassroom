import { useTranslation } from "react-i18next";
import { GrDocumentPdf } from "react-icons/gr";

// Le CV est dans public/ : il est servi à la racine du site,
// on le référence par son URL, sans l'importer (Vite ne permet
// pas d'importer les fichiers du dossier public).
const pdfCV = "/Mon-nouveau-CV.pdf";

export default function PdfDownloadButton() {
    const { t } = useTranslation();

    return (
        <>
            <a
                href={pdfCV}
                download="cv-benjamin-verlaine"
                aria-label={t("aria-btn-pdf")} // Accessible label for screen readers
                aria-describedby="cv-description"
                title={t("aria-btn-pdf")}
                // Correctif du 18 décembre 2026 : l'icône sortait du bouton
                // parce que sa largeur était fixe (w-64) alors que le texte
                // « CURRICULUM VITAE » en majuscules (text-xl) est plus
                // large que 256 px. Le bouton s'adapte désormais à son
                // contenu (w-auto, max-w-full) : le texte ne passe plus
                // à la ligne (whitespace-nowrap) et l'icône ne peut ni
                // rétrécir ni sortir du bouton (shrink-0, flex-none).
                className="inline-flex w-auto max-w-full items-center justify-center gap-2 px-4 py-2 text-xl font-medium text-center text-white uppercase transition-transform rounded btn bg-gradient-to-r from-orange-700 via-yellow-500 to-green-400 gradient element-to-rotate hover:scale-105 focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-black"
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
