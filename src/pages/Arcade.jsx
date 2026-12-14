import { Link } from "react-router-dom";
import { ArrowRight, Crown, Gamepad2 } from "lucide-react";
import { CgBee } from "react-icons/cg";

export default function Arcade() {
  return (
    <section className="px-3 py-4 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur sm:p-8">
        <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
          <Gamepad2 className="text-highlight" size={32} aria-hidden="true" />
          Arcade
        </h1>

        <Link
          to="/arcade/queen-spotter"
          className="group mt-6 grid overflow-hidden rounded-xl border border-white/15 bg-black/70 transition hover:border-highlight/60 focus-visible:outline-highlight sm:grid-cols-[38%_1fr]"
        >
          <div aria-hidden="true" className="relative grid min-h-40 place-items-center bg-amber-400/10 sm:min-h-56">
            <svg className="absolute inset-0 h-full w-full text-amber-300/20">
              <defs>
                <pattern id="honeycomb" width="60" height="34.64" patternUnits="userSpaceOnUse">
                  <path d="M0 17.32 10 0H30L40 17.32 30 34.64H10ZM40 17.32H60" fill="none" stroke="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#honeycomb)" />
            </svg>
            <div className="relative flex flex-col items-center rounded-full border border-amber-300/40 bg-[#211909] p-4 text-amber-300 transition-transform motion-safe:group-hover:scale-105">
              <Crown size={28} />
              <CgBee className="-mt-1 text-7xl" />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 p-5 sm:p-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-highlight">Coming soon</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Queen Spotter</h2>
            </div>
            <ArrowRight className="shrink-0 text-highlight" aria-hidden="true" />
          </div>
        </Link>
      </div>
    </section>
  );
}
