import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { GiHamburgerMenu } from "react-icons/gi";
import { NavLink } from "react-router-dom";
import PdfDownloadButton from "./PdfDownload";

// BurgerMenu component: handles responsive navigation with a modal for mobile screens
export default function BurgerMenu() {
    const { t } = useTranslation();

    // Utility function to apply dynamic classes to navigation links
    //
    // Correctif du 18 décembre 2026 (vérification en ligne) : le survol
    // d'un lien non actif mettait un fond orange à 25 % d'opacité
    // (hover:bg-complementary/25) — le fond devenait pêche très clair en
    // clair alors que le texte restait blanc, et brun sombre en sombre
    // alors que le texte restait sombre : le libellé devenait presque
    // invisible dans les deux modes. Maintenant, le survol utilise la
    // classe .nav-link-hover (index.css) : fond d'accent plein et texte
    // assorti dans chaque thème (clair #b94a12 + blanc, 5,2:1 ; sombre
    // #f59a5c + #2b1608, 7,9:1). Le bouton de la page active et le bouton
    // « CURRICULUM VITAE » ne changent pas.
    const navLinkClass = ({ isActive }) =>
        `btn btn-neutral uppercase text-center ${
            isActive
                ? "bg-complementary font-bold hover:bg-complementary"
                : "nav-link-hover"
        }`;

    // Function to close the modal
    const handleModalClose = () => {
        const modal = document.getElementById("my_modal_3");
        if (modal) {
            modal.style.visibility = "hidden";
            modal.close();
            modal.style.visibility = "";
        }
    };

    // Define navigation links
    const navLinks = [
        { path: "/project", label: t("menu-project") },
        { path: "/skills", label: t("menu-skills") },
        { path: "/contact", label: t("menu-contact") },
    ];

    // Prevent body scrolling when the modal is open
    useEffect(() => {
        const modal = document.getElementById("my_modal_3");

        const handleOpen = () => {
            document.body.style.overflow = "hidden";
        };

        const handleClose = () => {
            document.body.style.overflow = "auto";
        };

        modal?.addEventListener("show", handleOpen);
        modal?.addEventListener("close", handleClose);

        return () => {
            document.body.style.overflow = "auto";
            modal?.removeEventListener("show", handleOpen);
            modal?.removeEventListener("close", handleClose);
        };
    }, []);

    return (
        <div className="my-auto">
            {/* Mobile Menu Button.
                Correctif du 18 décembre 2026 (vérification en ligne) :
                l'icône était toujours blanche (text-white) : invisible
                sur fond clair, car le bouton est en position fixe et
                flotte au-dessus de la page crème quand on fait défiler.
                Maintenant, la classe .burger-btn (index.css) : icône
                noire en mode clair (#1e2e3e), crème en mode sombre
                (#f7ead9), sur une pastille claire en clair / sombre en
                sombre, pour rester visible aussi bien sur l'en-tête
                bleu que sur la page. */}
            <div className="lg:hidden">
                <button
                    className="fixed top-8 right-8 burger-btn"
                    onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                    }
                    aria-label={t("aria-menu-open")} // Accessible label for screen readers
                >
                    <GiHamburgerMenu size={36} />
                </button>
            </div>

            {/* Mobile Modal */}
            <dialog
                id="my_modal_3"
                className="modal"
                onClick={(e) => {
                    if (e.target === e.currentTarget) handleModalClose();
                }}
                aria-label={t("aria-menu-modal")} // Accessible label for the modal
            >
                <div className="flex flex-col items-center justify-center pt-12 modal-box">
                    <form
                        method="dialog"
                        className="flex flex-col items-center justify-center w-full gap-4"
                    >
                        {/* Close Button */}
                        <button
                            className="absolute btn btn-sm btn-circle btn-ghost right-2 top-2"
                            onClick={handleModalClose}
                            aria-label={t("aria-menu-close")} // Accessible label
                        >
                            ✕
                        </button>

                        {/* Navigation Links */}
                        {navLinks.map(({ path, label }) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({ isActive }) =>
                                    `${navLinkClass({
                                        isActive,
                                    })} flex items-center justify-center w-full max-w-xs`
                                }
                                onClick={handleModalClose}
                            >
                                {label}
                            </NavLink>
                        ))}

                        {/* PDF Download Button */}
                        <PdfDownloadButton className="w-full max-w-xs" />
                    </form>
                </div>
            </dialog>

            {/* Desktop Navigation */}
            <nav className="justify-end hidden gap-4 mr-4 lg:flex font-nav">
                {navLinks.map(({ path, label }) => (
                    <NavLink key={path} to={path} className={navLinkClass}>
                        {label}
                    </NavLink>
                ))}

                {/* PDF Download Button */}
                <PdfDownloadButton />
            </nav>
        </div>
    );
}
