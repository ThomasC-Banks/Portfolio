import Image from "next/image";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  tags: readonly string[];
  onClick: () => void;
};

export const ProjectCard = ({
  src,
  title,
  description,
  tags,
  onClick,
}: ProjectCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left w-full h-full flex flex-col relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] transition duration-300 hover:border-[#7042f8] hover:shadow-[#7042f8]/30 hover:-translate-y-1"
    >
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={title}
          width={1000}
          height={1000}
          className="w-full object-contain transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="relative p-4 flex flex-col flex-1">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-gray-300 text-sm flex-1">{description}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-1 rounded-md bg-[rgba(112,66,248,0.15)] border border-[rgba(112,66,248,0.35)] text-[#b49bff]"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="mt-4 text-sm font-medium text-cyan-400 inline-flex items-center gap-1">
          Voir le détail
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </button>
  );
};
