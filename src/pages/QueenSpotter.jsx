import { Link } from "react-router-dom";
import { ArrowLeft, Crown } from "lucide-react";

export default function QueenSpotter() {
  return (
    <section className="px-3 py-4 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur sm:p-8">
        <Link to="/arcade" className="inline-flex min-h-11 items-center gap-2 text-sm text-highlight hover:underline">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Arcade
        </Link>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Queen Spotter</h1>
        <div className="mt-6 grid min-h-64 sm:aspect-video place-items-center rounded-xl border border-white/10 bg-black/80">
          {/* Replace this placeholder with the game when ready. */}
          <div className="text-center">
            <Crown className="mx-auto mb-3 text-amber-300" size={44} aria-hidden="true" />
            <p className="text-lg font-semibold">Coming soon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
