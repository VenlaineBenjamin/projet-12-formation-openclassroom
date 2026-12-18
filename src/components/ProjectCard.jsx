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
    const technologyColors = {
        React: "bg-[#66DBFB] hover:bg-[#5FD3FF]",
        JavaScript: "bg-[#F7E025] hover:bg-[#F6D700]",
        HTML: "bg-[#EC622C] hover:bg-[#E15B00]",
        CSS: "bg-[#663399] hover:bg-[#5C2F7A]",
        SASS: "bg-[#CC6699] hover:bg-[#B35770]",
        Redux: "bg-[#764ABC] hover:bg-[#6A3DAB]",
    };

    // Default color for unknown technologies
    const getTechnologyColor = (tech) =>
        technologyColors[tech] || "bg-gray-500";

    return (
        <div
            className="p-4 transition-transform transform rounded-[28px] shadow-soft cursor-pointer bg-base-100 hover:scale-105"
            onClick={onClick}
        >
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

            {/* Description */}
            <p className="text-sm text-gray-600">{description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mt-2">
                {technologies.map((tech, index) => (
                    <span
                        key={index}
                        className={`inline-flex items-center gap-1 ${getTechnologyColor(
                            tech.name,
                        )} text-white text-xs font-semibold py-1 px-2 rounded-full shadow-sm`}
                    >
                        {tech.icon} {tech.name}
                    </span>
                ))}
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
