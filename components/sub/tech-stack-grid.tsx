import { techs } from "@/components/sub/techs";

export const TechStackGrid = () => {
  return (
    <div className="w-full max-w-[900px] mx-auto px-6">
      <p className="text-center text-sm uppercase tracking-[3px] text-cyan-400 mb-7">
        Stack &amp; outils
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {techs.map((tech) => (
          <div
            key={tech.name}
            style={{ ["--c" as string]: tech.color }}
            className="group flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#7042f85e] bg-[rgba(3,0,20,0.5)] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--c)]"
          >
            <tech.Icon size={18} color={tech.color} />
            <span className="text-sm font-medium text-gray-200 group-hover:text-white">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
