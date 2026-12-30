import { Users, Code2 } from "lucide-react";
import { LogoOnDark } from "./Logo";

/* Orbit rings: each ring rotates slowly; chips are counter-rotated (see .orbit-chip) so labels stay upright. */
const RINGS: { size: string; dur: number; reverse?: boolean; chips: { label: string; a: number; hot?: boolean }[] }[] = [
  {
    size: "100%",
    dur: 110,
    chips: [
      { label: "React", a: 15 },
      { label: "AWS", a: 135, hot: true },
      { label: "QA", a: 250 },
    ],
  },
  {
    size: "72%",
    dur: 80,
    reverse: true,
    chips: [
      { label: "Java", a: 60 },
      { label: "DevOps", a: 195, hot: true },
      { label: "Data", a: 315 },
    ],
  },
  {
    size: "46%",
    dur: 55,
    chips: [
      { label: ".NET", a: 105 },
      { label: "AI / ML", a: 285, hot: true },
    ],
  },
];

export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[520px]" aria-hidden="true">
      {/* soft glow behind the core */}
      <div
        className="absolute inset-[18%] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(233, 168, 37,0.28), rgba(27, 79, 156,0.18) 60%, transparent 75%)" }}
      />

      {RINGS.map((ring) => (
        <div
          key={ring.size}
          className="orbit"
          style={{
            width: ring.size,
            height: ring.size,
            animationDuration: `${ring.dur}s`,
            animationDirection: ring.reverse ? "reverse" : "normal",
          }}
        >
          {ring.chips.map((chip) => (
            <div key={chip.label} className="orbit-slot" style={{ ["--a" as string]: `${chip.a}deg` }}>
              <span
                className={`orbit-chip ${chip.hot ? "orbit-chip-hot" : ""}`}
                style={{
                  ["--a" as string]: `${chip.a}deg`,
                  animationDuration: `${ring.dur}s`,
                  animationDirection: ring.reverse ? "reverse" : "normal",
                }}
              >
                <i />
                {chip.label}
              </span>
            </div>
          ))}
        </div>
      ))}

      {/* core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-sm animate-pulse-glow sm:h-28 sm:w-28">
          <LogoOnDark size={56} />
        </div>
      </div>

      {/* floating descriptor cards */}
      <div className="absolute -left-1 top-[6%] hidden items-center gap-3 rounded-xl border border-white/15 bg-[#050F2B]/70 px-4 py-3 backdrop-blur-md sm:flex animate-float-slow">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-amber/15 text-signal-amber">
          <Users size={18} />
        </span>
        <span>
          <span className="block text-xs font-bold text-white">Staffing</span>
          <span className="block text-[11px] text-white/60">Vetted engineers, ready to start</span>
        </span>
      </div>
      <div className="absolute -right-1 bottom-[8%] hidden items-center gap-3 rounded-xl border border-white/15 bg-[#050F2B]/70 px-4 py-3 backdrop-blur-md sm:flex animate-float-delayed">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-amber/15 text-signal-amber">
          <Code2 size={18} />
        </span>
        <span>
          <span className="block text-xs font-bold text-white">Development</span>
          <span className="block text-[11px] text-white/60">Built end to end, fixed scope</span>
        </span>
      </div>
    </div>
  );
}
