import { useTranslation } from "react-i18next";
import { FaDev, FaGithubSquare, FaLinkedin } from "react-icons/fa";
import LanguageSwitcher from "../components/LanguageSwitcher";
import ThemeSwitch from "../components/ThemeSwitch";
// Version du site (package.json) : affichée dans la barre du bas.
// Le numéro suit le versionnage sémantique majeur.mineur.correctif
// (voir VERSIONNEMENT.md) : on ne change que "version" dans
// package.json, l'affichage suit automatiquement.
import pkg from "../../package.json";

export default function Footer() {
    const { t } = useTranslation();
    return (
        <>
            {/* Main Footer Container */}
            <footer className="footer-social">
                <div className="footer-social-inner">
                    {/* Heading + language/theme switchers on one line */}
                    <div className="footer-social-head">
                        <h2 className="social-heading">{t("find-me")}</h2>
                        <div className="footer-switchers">
                            <LanguageSwitcher />
                            <ThemeSwitch />
                        </div>
                    </div>
                    {/* Social media links, side by side */}
                    <nav className="social-row" aria-label={t("find-me")}>
                        {[
                            {
                                href: "https://www.linkedin.com/in/benjamin-verlaine-bb3314255/",
                                name: "LinkedIn",
                                sub: t("social-linkedin-sub"),
                                title: t("info-linkedin"),
                                icon: <FaLinkedin />,
                            },
                            {
                                href: "https://github.com/VenlaineBenjamin",
                                name: "GitHub",
                                sub: t("social-github-sub"),
                                title: t("info-github"),
                                icon: <FaGithubSquare />,
                            },
                            {
                                href: "https://dev.to/venlainebenjamin",
                                name: "DEV Community",
                                sub: t("social-dev-sub"),
                                title: t("info-blog"),
                                icon: <FaDev />,
                            },
                        ].map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={link.title}
                                aria-label={link.title} // SEO: Added for accessibility
                                className="social"
                            >
                                <span className="ic" aria-hidden="true">
                                    {link.icon}
                                </span>
                                <span className="social-text">
                                    <b>{link.name}</b>
                                    <span className="social-sub">
                                        {link.sub}
                                    </span>
                                </span>
                                <svg
                                    className="arrow"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M7 17 17 7M9 7h8v8" />
                                </svg>
                            </a>
                        ))}
                    </nav>
                </div>
            </footer>
            {/* Footer Disclaimer */}
            <div className="footer-bottom flex items-center justify-center bg-black">
                <p className="text-sm text-gray-200">
                    Benjamin Verlaine - © {new Date().getFullYear()}{" "}
                    <a
                        className="text-blue-500"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://github.com/VenlaineBenjamin/projet-12-formation-openclassroom"
                        aria-label="Portfolio GitHub Repository"
                    >
                        {t("link-github")}
                    </a>{" "}
                    <span className="text-gray-400">· v{pkg.version}</span>
                </p>
            </div>
        </>
    );
}
