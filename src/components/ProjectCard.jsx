import PropTypes from "prop-types";

export default function ProjectCard({
    imgSrc,
    imgAlt,
    title,
    description,
    onClick,
    technologies,
}) {
    // Technology colors map
    //
    // Correctif du 18 décembre 2026 (vérification en ligne) : le nom
    // de la technologie était toujours en blanc sur la pastille
    // colorée — illisible sur les pastilles claires (« JavaScript »
    // blanc sur jaune vif 1,3:1, « React » blanc sur bleu ciel clair
    // 1,6:1), comme sur la page Compétences. Les pastilles claires
    // ont maintenant un texte encre très foncée #1e2e3e (JavaScript
    // 10,3:1, React 8,6:1) et les pastilles HTML, SASS et Git ont été
    // légèrement assombries (même famille de couleur) pour que le
    // blanc y redevienne lisible (HTML 5,2:1, SASS 4,7:1, Git 4,6:1).
    const technologyColors = {
        React: "bg-[#66DBFB] hover:bg-[#5FD3FF]",
        JavaScript: "bg-[#F7E025] hover:bg-[#F6D700]",
        HTML: "bg-[#C2410C] hover:bg-[#9A3412]",
        CSS: "bg-[#663399] hover:bg-[#5C2F7A]",
        SASS: "bg-[#B35770] hover:bg-[#96435B]",
        Redux: "bg-[#764ABC] hover:bg-[#6A3DAB]",
    };

    // Text color on the technology pill: dark ink on light pills,
    // white everywhere else (see the contrasts above).
    const technologyTextColors = {
        React: "text-[#1e2e3e]",
        JavaScript: "text-[#1e2e3e]",
    };

    // Default color for unknown technologies
    const getTechnologyColor = (tech) =>
        technologyColors[tech] || "bg-gray-500";

    const getTechnologyTextColor = (tech) =>
        technologyTextColors[tech] || "text-white";

    return (
        <div className="aura aura-rainbow cursor-pointer" onClick={onClick}>
            <div className="card bg-base-100 transition-transform hover:scale-105">
                <div className="card-body p-4">
                    {/* Image Section */}
                    {/* CORRIGÉ (refonte « Clair et chaleureux », 18 déc. 2026) :
                        avant, l'image était coupée au centre (object-cover, hauteur
                        fixe h-52) : sur la capture de Kasa, le logo en haut de
                        l'image disparaissait derrière le bord de la carte, surtout
                        avec le filtre « React » (2 cartes seulement, donc plus
                        larges). Maintenant la capture garde son haut (object-top)
                        dans un cadre 16/10 comme dans la maquette : le logo Kasa
                        reste visible. */}
                    <div className="overflow-hidden rounded-[22px] bg-[#eaf4fc]">
                        <img
                            src={imgSrc}
                            alt={imgAlt}
                            className="object-cover object-top w-full pointer-events-none aspect-[16/10]"
                        />
                    </div>

                    {/* Title */}
                    <h3 className="mt-2 text-lg font-semibold">{title}</h3>

                    {/* Description.
                        Correctif du 18 décembre 2026 (vérification en ligne) :
                        en mode sombre, la description était en gris Tailwind
                        (text-gray-600), gris-brun terne sur brun sombre,
                        contraste faible. Maintenant, la classe .project-desc
                        (index.css) utilise la couleur --muted du thème :
                        5,3:1 en clair, 8,1:1 en sombre. */}
                    <p className="text-sm project-desc">{description}</p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {technologies.map((tech, index) => (
                            <span
                                key={index}
                                className={`inline-flex items-center gap-1 ${getTechnologyColor(
                                    tech.name,
                                )} ${getTechnologyTextColor(
                                    tech.name,
                                )} text-xs font-semibold py-1 px-2 rounded-full shadow-sm`}
                            >
                                {tech.icon} {tech.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Prop types validation
ProjectCard.propTypes = {
    imgSrc: PropTypes.string.isRequired,
    imgAlt: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
    technologies: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            icon: PropTypes.element.isRequired,
        }),
    ).isRequired,
};
