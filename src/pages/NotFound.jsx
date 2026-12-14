import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-3 py-8 sm:px-6 sm:py-20">
      <div className="rounded-2xl border border-white/10 bg-black/60 px-5 py-10 text-center shadow-xl backdrop-blur sm:p-14">
        <div className="flex items-center justify-center gap-3 text-highlight sm:gap-6">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-highlight" />
          <span className="font-hacked text-8xl leading-none sm:text-9xl">404</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-highlight" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Page not found</h1>
        <p className="mt-3 text-white/75">
          This page may have moved, or the link may be incorrect.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-highlight px-5 text-sm font-semibold text-bg transition hover:bg-white">
            <ArrowLeft size={18} aria-hidden="true" />
            Back home
          </Link>
          <Link to="/projects" className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold transition hover:bg-white/15">
            View projects
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
