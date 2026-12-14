import { NavLink, Outlet, useMatch } from "react-router-dom";
//import BackgroundLiquidEther from "./components/BackgroundLiquidEther";
import BackgroundColorBends from "./components/BackgroundColorBends";


const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center justify-center rounded-xl px-1 text-[13px] min-[420px]:px-2 min-[420px]:text-sm md:min-h-0 md:px-3 md:py-2 transition border ${
    isActive ? "bg-white/5 border-white/15" : "border-transparent hover:bg-white/15"
  }`;

export default function Layout() {
  const inGame = useMatch("/arcade/queen-spotter");
  return (
    <div className="min-h-screen flex flex-col text-white relative">
      {inGame ? (
        <div aria-hidden="true" className="fixed inset-0 -z-10 bg-gradient-to-br from-teal-950 via-bg to-indigo-950" />
      ) : <BackgroundColorBends />}

      {/* Header/Nav */}
      <header className="sticky top-0 z-20 backdrop-blur bg-black/60 border-b border-white/10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-1 px-2 pb-2 pt-3 md:flex-row md:justify-between md:px-6 md:py-4">
          <div className="font-semibold tracking-tight">Darian Rowat</div>

          <nav className="grid w-full grid-cols-3 min-[360px]:flex min-[360px]:justify-evenly md:w-auto md:gap-2">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/projects" className={linkClass}>Projects</NavLink>
            <NavLink to="/gallery" className={linkClass}>Gallery</NavLink>
            <NavLink to="/arcade" className={linkClass}>Arcade</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>
        </div>
      </header>

      {/* Page */}
      <main className="relative flex-1 max-w-5xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/60">
        <div className="max-w-5xl mx-auto px-6 py-6 text-sm text-white/70">
          © {new Date().getFullYear()} Darian Rowat
        </div>
      </footer>
    </div>
  );
}
