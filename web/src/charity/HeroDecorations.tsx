const ORBS = [
  { className: "top-[6%] -left-[4%] size-56 bg-amber-400/25 charity-drift" },
  { className: "top-[18%] right-[4%] size-40 bg-orange-300/20 charity-drift charity-drift-delay-1" },
  { className: "bottom-[12%] left-[10%] size-44 bg-rose-300/15 charity-drift charity-drift-delay-2" },
  { className: "bottom-[20%] right-[6%] size-32 bg-amber-200/20 charity-drift charity-drift-delay-3" },
] as const;

const RINGS = [
  { className: "top-[38%] right-[14%] size-28 charity-ring charity-drift charity-drift-delay-2" },
  { className: "top-[52%] left-[6%] size-20 charity-ring charity-drift charity-drift-delay-1" },
] as const;

const HeroDecorations = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ORBS.map((orb) => (
        <div key={orb.className} className={`absolute rounded-full blur-3xl ${orb.className}`} />
      ))}
      {RINGS.map((ring) => (
        <div key={ring.className} className={`absolute rounded-full ${ring.className}`} />
      ))}
    </div>
  );
};

export default HeroDecorations;
