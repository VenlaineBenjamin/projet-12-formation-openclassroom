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
                className="flex items-center justify-center w-64 px-4 py-2 text-xl font-medium text-center text-white uppercase transition-transform rounded btn bg-gradient-to-r from-orange-700 via-yellow-500 to-green-400 gradient element-to-rotate hover:scale-105 focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-black"
            >
                <span id="cv-description" hidden>
                    Ce fichier est un Curriculum Vitae au format PDF. Taille
                    environ 1 Mo.
                </span>
                <span>Curriculum Vitae</span>
                <GrDocumentPdf className="ml-2" size={20} aria-hidden="true" />
            </a>
        </>
    );
}
