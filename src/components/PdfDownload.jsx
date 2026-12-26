import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { GrDocumentPdf } from "react-icons/gr";

// Les deux CV sont dans public/ : ils sont servis à la racine du
// site, on les référence par leur URL, sans les importer (Vite ne
// permet pas d'importer les fichiers du dossier public).
// Le CV anglais doit aussi être copié dans public/ sous ce nom.
const pdfCVFr = "/Mon-nouveau-CV.pdf";
const pdfCVEn = "/cv-benjamin-dev-english-version.pdf";

export default function PdfDownloadButton({ className = "" }) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const closeButtonRef = useRef(null);

    // Quand la pop-up s'ouvre : fermer avec Échap, et mettre le
    // focus sur le bouton « Fermer » pour les lecteurs d'écran.
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        closeButtonRef.current?.focus();
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open]);

    // Ouvre la pop-up (voir correctif 5 ci-dessus : on ferme
    // d'abord le menu burger s'il est ouvert).
    const openPopup = () => {
        document.getElementById("my_modal_3")?.close();
        setOpen(true);
    };

    // Largeur : celle que l'appelant demande, sinon la largeur
    // automatique du 18 décembre (le bouton s'adapte à son contenu).
    const widthClass = className ? className : "w-auto max-w-full";

    return (
        <>
            <div
                className={`aura aura-rainbow aura-button cv-entrance inline-flex shrink-0 ${widthClass}`}
            >
                <button
                    type="button"
                    onClick={openPopup}
                    aria-label={t("aria-cv-popup")}
                    aria-describedby="cv-description"
                    aria-haspopup="dialog"
                    title={t("aria-cv-popup")}
                    className="cv-shine group inline-flex w-full flex-nowrap items-center justify-center gap-2 px-4 py-2 text-lg font-medium text-center text-white uppercase transition-transform rounded-full btn bg-gradient-to-r from-orange-700 via-yellow-500 to-green-400 gradient element-to-rotate hover:scale-105 focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-black sm:text-xl"
                >
                    <span id="cv-description" hidden></span>
                    <span className="whitespace-nowrap">Curriculum Vitae</span>
                    <GrDocumentPdf
                        className="shrink-0 flex-none transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-12"
                        size={20}
                        aria-hidden="true"
                    />
                </button>
            </div>

            {/* Pop-up de choix de la version du CV, affichée en portail
                sur document.body (voir correctif 5 ci-dessus). */}
            {open &&
                createPortal(
                    <div
                        className="cv-modal-backdrop"
                        role="dialog"
                        aria-modal="true"
                        aria-label={t("cv-popup-title")}
                        onClick={() => setOpen(false)}
                    >
                        <div
                            className="cv-modal-panel"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                ref={closeButtonRef}
                                onClick={() => setOpen(false)}
                                aria-label={t("cv-popup-close")}
                                className="cv-modal-close"
                            >
                                ✕
                            </button>
                            <h2 className="cv-modal-title">
                                {t("cv-popup-title")}
                            </h2>
                            <a
                                href={pdfCVFr}
                                download="CV-Benjamin-Verlaine-FR.pdf"
                                className="cv-modal-option"
                                onClick={() => setOpen(false)}
                            >
                                <GrDocumentPdf
                                    className="cv-modal-option-icon"
                                    size={26}
                                    aria-hidden="true"
                                />
                                <span className="cv-modal-option-text">
                                    <strong>{t("cv-popup-fr")}</strong>
                                    <span>{t("cv-popup-fr-desc")}</span>
                                </span>
                            </a>
                            <a
                                href={pdfCVEn}
                                download="CV-Benjamin-Verlaine-EN.pdf"
                                className="cv-modal-option"
                                onClick={() => setOpen(false)}
                            >
                                <GrDocumentPdf
                                    className="cv-modal-option-icon"
                                    size={26}
                                    aria-hidden="true"
                                />
                                <span className="cv-modal-option-text">
                                    <strong>{t("cv-popup-en")}</strong>
                                    <span>{t("cv-popup-en-desc")}</span>
                                </span>
                            </a>
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
}
