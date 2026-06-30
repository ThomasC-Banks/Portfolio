import { HeroContent } from "@/components/sub/hero-content";

export const Hero = () => {
  return (
    <div className="relative flex flex-col h-full w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 38%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 38%)",
        }}
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      {/* Voile de fondu en bas pour supprimer la ligne de coupure */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-b from-transparent to-[#030014] -z-10" />

      <HeroContent />
    </div>
  );
};
