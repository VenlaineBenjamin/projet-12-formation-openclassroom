import { useTranslation } from "react-i18next"; // Importing translation hook for localization
import { FaCss3, FaGitAlt, FaHtml5, FaJs } from "react-icons/fa";
import {
    SiFigma,
    SiGithub,
    SiReact,
    SiReactrouter,
    SiRedux,
    SiSass,
    SiTailwindcss,
    SiVite,
} from "react-icons/si";

export default function About() {
    // Extracting the translation function for multi-language support
    const { t } = useTranslation();

    // Categorizing skills into frontend, frameworks, and tools
    //
    // Correctif du 18 décembre 2026 (vérification en ligne) : le nom
    // de la compétence était toujours en blanc sur la tuile colorée —
    // illisible sur les tuiles claires (« JavaScript » blanc sur jaune
    // vif 1,3:1, « React » blanc sur bleu ciel clair 1,6:1). Chaque
    // compétence a maintenant sa couleur de texte (textColor) :
    // encre très foncée #1e2e3e sur les tuiles claires, blanc sur lesA
    // tuiles foncées. Contrastes calculés pour le nom (14 px, semi-gras) :
    // JavaScript 10,3:1, React 8,6:1, Tailwind CSS 5,7:1, HTML 5,2:1,
    // CSS 8,4:1, Sass 4,7:1, Redux 6,0:1, React Router 4,8:1,
    // Vite 6,3:1, Git 4,6:1, GitHub 17,9:1, Figma 4,6:1.
    // Pour atteindre ces contrastes, les tuiles HTML, Sass, Vite, Git
    // et Figma ont été légèrement assombries (même famille de couleur) :
    // le blanc y redevient lisible. Les icônes suivent la couleur du
    // texte (elles héritent de color) et ne changent pas de forme.
    const categorizedSkills = [
        {
            category: t("skill-frontend"),
            skills: [
                {
                    name: "HTML",
                    tip: "skill-tip-html",
                    icon: <FaHtml5 />,
                    color: "#C2410C",
                    hoverColor: "#9A3412",
                    textColor: "#ffffff",
                },
                {
                    name: "CSS",
                    tip: "skill-tip-css",
                    icon: <FaCss3 />,
                    color: "#663399",
                    hoverColor: "#5C2F7A",
                    textColor: "#ffffff",
                },
                {
                    name: "JavaScript",
                    tip: "skill-tip-javascript",
                    icon: <FaJs />,
                    color: "#F7E025",
                    hoverColor: "#F6D700",
                    textColor: "#1e2e3e",
                },
                {
                    name: "Sass",
                    tip: "skill-tip-sass",
                    icon: <SiSass />,
                    color: "#B35770",
                    hoverColor: "#96435B",
                    textColor: "#ffffff",
                },
                {
                    name: "Tailwind CSS",
                    tip: "skill-tip-tailwind",
                    icon: <SiTailwindcss />,
                    color: "#06B6D4",
                    hoverColor: "#06A5C1",
                    textColor: "#1e2e3e",
                },
            ],
        },
        {
            category: t("skill-frameworks"),
            skills: [
                {
                    name: "React",
                    tip: "skill-tip-react",
                    icon: <SiReact />,
                    color: "#66DBFB",
                    hoverColor: "#5FD3FF",
                    textColor: "#1e2e3e",
                },
                {
                    name: "Redux",
                    tip: "skill-tip-redux",
                    icon: <SiRedux />,
                    color: "#764ABC",
                    hoverColor: "#6A3DAB",
                    textColor: "#ffffff",
                },
                {
                    name: "React Router",
                    tip: "skill-tip-router",
                    icon: <SiReactrouter />,
                    color: "#6B7280",
                    hoverColor: "#5B5F6E",
                    textColor: "#ffffff",
                },
                {
                    name: "Vite",
                    tip: "skill-tip-vite",
                    icon: <SiVite />,
                    color: "#4F46E5",
                    hoverColor: "#4338CA",
                    textColor: "#ffffff",
                },
            ],
        },
        {
            category: t("skill-tools"),
            skills: [
                {
                    name: "Git",
                    tip: "skill-tip-git",
                    icon: <FaGitAlt />,
                    color: "#D93A1E",
                    hoverColor: "#B93215",
                    textColor: "#ffffff",
                },
                {
                    name: "GitHub",
                    tip: "skill-tip-github",
                    icon: <SiGithub />,
                    color: "#181717",
                    hoverColor: "#111111",
                    textColor: "#ffffff",
                },
                {
                    name: "Figma",
                    tip: "skill-tip-figma",
                    icon: <SiFigma />,
                    color: "#D9381E",
                    hoverColor: "#B93215",
                    textColor: "#ffffff",
                },
            ],
        },
    ];

    return (
        <section className="my-10 xl:mt-20">
            {" "}
            {/* Main container for the About section */}
            <header className="flex flex-col items-center justify-center gap-4 xl:gap-8">
                <h2 className="text-xl font-bold xl:text-4xl text-start font-title text-complementary">
                    {t("welcome-skills")}
                </h2>
            </header>
            <div className="flex flex-col items-center gap-10 pt-4">
                {categorizedSkills.map((category) => (
                    <article
                        key={category.category}
                        // CORRIGÉ (refonte « Clair et chaleureux », 18 déc. 2026) :
                        // avant, chaque groupe faisait 1/3 de large sur écran
                        // large (xl:w-1/3) : les tuiles étaient étroites et
                        // il restait un grand vide à droite et en dessous.
                        // Maintenant le groupe est large et centré.
                        className="w-full max-w-4xl px-4"
                    >
                        {" "}
                        {/* Each skill category */}
                        <h3 className="my-4 text-lg font-semibold xl:text-2xl text-complementary">
                            {t(category.category)}{" "}
                            {/* Displaying category name */}
                        </h3>
                        <div className="flex flex-wrap justify-center gap-4 p-4 rounded-[28px] shadow-soft md:p-6 bg-base-200 md:flex-row">
                            {category.skills.map((skill) => (
                                <div
                                    key={skill.name}
                                    className="tooltip" // Tooltip : petite description de la compétence (26 déc. 2026)
                                    data-tip={t(skill.tip)}
                                    aria-label={`${skill.name} : ${t(skill.tip)}`} // Nom + description, pour les lecteurs d'écran
                                >
                                    <div
                                        key={skill.name}
                                        // CORRIGÉ : tuiles plus grandes et
                                        // de taille uniforme (min-w-28 et
                                        // min-h-28), coins plus arrondis.
                                        // La couleur du texte vient de
                                        // skill.textColor (voir le
                                        // correctif en tête de fichier) :
                                        // ne pas remettre text-white ici.
                                        className="flex flex-col items-center justify-center gap-2 p-4 text-5xl text-center transition-transform transform border min-w-28 min-h-28 rounded-2xl hover:translate-y-1 hover:scale-110"
                                        style={{
                                            backgroundColor: skill.color,
                                            color: skill.textColor,
                                        }}
                                        onMouseEnter={(e) =>
                                            (e.currentTarget.style.backgroundColor =
                                                skill.hoverColor)
                                        }
                                        onMouseLeave={(e) =>
                                            (e.currentTarget.style.backgroundColor =
                                                skill.color)
                                        }
                                    >
                                        {skill.icon}
                                        <span className="text-sm font-semibold">
                                            {skill.name}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
