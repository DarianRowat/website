import { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Pause, Play } from "lucide-react";
import BroodFrame from "../components/BroodFrame";
import useBeeMotion from "./useBeeMotion";
import "./QueenSpotter.css";

const Bee = memo(function Bee({ queen, marked }) {
  return (
    <svg viewBox="0 0 48 64" aria-hidden="true" className="h-full w-full">
      <g stroke="#21150d" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M21 13 15 5m12 8 6-8M20 24 10 18 8 12m20 12 10-6 2-6M18 28 6 26 3 31m27-3 12-2 3 5M18 32 9 40 8 47m22-15 9 8 1 7" />
        <path fill={queen ? "#d47826" : "#f4ad32"} d={queen
          ? "M24 25C8 25 13 52 24 62 35 52 40 25 24 25Z"
          : "M24 25C9 25 11 46 24 52 37 46 39 25 24 25Z"} />
        <path strokeWidth={queen ? 2 : 5} d="M16 34Q24 38 32 34M17 42Q24 46 31 42" />
        {queen && <path d="M18 50Q24 53 30 50" />}
        <ellipse cx="24" cy="15" rx="8" ry="7" fill="#271c15" />
        <ellipse cx="24" cy="25" rx="9" ry="9" fill="#92501a" />
        <ellipse cx="24" cy="25" rx="6" ry="7" fill="#402518" stroke="#c18837" />
      </g>
      {[1,-1].map(side => (
        <g key={side} transform={side === 1 ? undefined : "translate(48 0) scale(-1 1)"}>
          <path fill="#e6f4eb" fillOpacity=".82" stroke="#654d34" d="M20 24C8 24 0 44 8 46Q17 49 20 24Z" />
          <path stroke="#78644d" strokeWidth=".8" fill="none" d="M19 26 9 40 8 45M12 36 14 42" />
          <circle cx="19" cy="13" r="1.5" fill="#fff4bb" />
        </g>
      ))}
      {queen && marked && (
        <g>
          <circle cx="24" cy="25" r="10" fill="#003920" stroke="#caffdd" strokeWidth="1.5" />
          <circle cx="24" cy="25" r="8" fill="#00ff70" />
          <circle cx="21" cy="22" r="2" fill="#effff4" />
        </g>
      )}
    </svg>
  );
});

function round(score) {
  const workers = 15 + 3 * score;
  const count = workers + 1;
  const queen = Math.floor(Math.random() * count);
  return Array.from({ length: count }, (_, i) => ({
    queen: i === queen,
  }));
}

function timeCap(score) {
  const seconds = [30, 28, 25, 20, 15, 14, 13, 12, 11, 10, 9, 9, 8, 8, 7, 6, 5, 5, 4];
  return (seconds[score] ?? 3) * 1000;
}

function newFrame(score) {
  return { score, bees: round(score), seed: Math.floor(Math.random() * 4294967296) };
}

function start(time) {
  return { phase: "playing", ...newFrame(0), deadline: time + timeCap(0), feedback: "" };
}

export default function QueenSpotter() {
  const [easy, setEasy] = useState(false);
  const [game, setGame] = useState({ phase: "ready", score: 0, bees: [], seed: 1, remaining: timeCap(0) });
  const [now, setNow] = useState(Date.now);
  const { phase, score, bees, deadline } = game;
  const playing = phase === "playing";
  const field = useBeeMotion(bees, playing);
  const remaining = playing ? deadline - now : game.remaining;

  function pause() {
    setGame(g => g.phase === "playing" ? { ...g, phase: "paused", remaining: Math.max(0, g.deadline - Date.now()) } : g);
  }

  useEffect(() => {
    if (!playing) return;
    // Update only when the displayed second changes, using the absolute deadline.
    let timer;
    function tick() {
      const time = Date.now();
      setNow(time);
      if (time >= deadline) {
        setGame(g => g.deadline === deadline ? { ...g, phase: "over", remaining: 0 } : g);
        return;
      }
      timer = setTimeout(tick, (deadline - time) % 1000 || 1000);
    }
    tick();
    function visibility() {
      if (document.hidden) pause();
    }
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing, deadline]);

  function choose(queen) {
    const time = Date.now();
    if (!playing || time >= deadline) return;
    setNow(time);
    if (queen) {
      const cap = timeCap(score + 1);
      const nextDeadline = Math.min(deadline + 4000, time + cap);
      setGame({ phase, ...newFrame(score + 1), deadline: nextDeadline, feedback: "Queen!" });
    } else {
      setGame({ ...game, deadline: deadline - 3000, phase: deadline - 3000 <= time ? "over" : phase, remaining: 0, feedback: "Worker! -3s" });
    }
  }

  function begin() {
    const time = Date.now();
    setNow(time);
    setGame(phase === "paused" ? { ...game, phase: "playing", deadline: time + remaining } : start(time));
  }

  return (
    <section className="px-3 py-3 sm:px-6 sm:py-6">
      <div className="rounded-2xl border border-white/10 bg-black/70 p-3 shadow-xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link to="/arcade" className="inline-flex min-h-11 items-center gap-2 text-sm text-highlight hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> Arcade
          </Link>
          <h1 className="text-xl font-bold tracking-tight sm:text-3xl">Queen Spotter</h1>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <label className="flex min-h-11 w-fit cursor-pointer items-center gap-2 text-sm font-semibold">
            <input type="checkbox" role="switch" checked={easy} onChange={e => setEasy(e.target.checked)} className="peer sr-only" />
            <span aria-hidden="true" className="w-10 rounded-full bg-white/25 p-1 transition-colors after:block after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-green-600 peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-highlight" />
            Easy Mode
          </label>
          <span className="text-xs text-white/80">Round {score + 1} &middot; Max {timeCap(score) / 1000}s</span>
        </div>
        <div className="flex min-h-12 items-center justify-between gap-1 text-sm font-semibold tabular-nums">
          <span>Found {score}</span>
          <span role="status" className="text-amber-300">{playing && game.feedback}</span>
          <div className="flex items-center">
            <span className={remaining <= 5000 ? "text-red-300" : "text-highlight"}>{Math.max(0, Math.ceil(remaining / 1000))}s</span>
            {playing && <button onClick={pause} aria-label="Pause" className="grid h-11 w-11 place-items-center"><Pause size={18} /></button>}
          </div>
        </div>
        <BroodFrame seed={game.seed}>
          {bees.length > 0 && (
            <div ref={field} className="bee-field" hidden={phase === "paused"}>
              {bees.map((bee, i) => (
                <button key={i} aria-label={"Bee " + (i + 1)} disabled={!playing}
                  onClick={() => choose(bee.queen)}
                  className={phase === "over" && bee.queen ? "bee revealed" : "bee"} style={{ zIndex: bee.queen ? 1 : 0 }}>
                  <Bee queen={bee.queen} marked={easy} />
                </button>
              ))}
            </div>
          )}
          {(phase === "ready" || phase === "paused") && (
            <div className="absolute inset-0 grid place-items-center bg-black/50 p-2">
              <div className="max-w-sm rounded-2xl border border-amber-200/30 bg-[#1c120b]/95 p-5 text-center shadow-xl">
                <div className="mx-auto h-20 w-16"><Bee queen marked={easy} /></div>
                <h2 className="mt-2 text-xl font-bold">{phase === "paused" ? "Paused" : "Find the queen"}</h2>
                <p className="mt-2 text-sm text-white/85">{easy ? "Look for the bright green dot on the queen's back." : "Look for the long amber abdomen extending past her wings."}</p>
                <button onClick={begin} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-6 font-bold text-black hover:bg-amber-200">
                  <Play size={18} /> {phase === "paused" ? "Resume" : "Start game"}
                </button>
              </div>
            </div>
          )}
        </BroodFrame>
        {phase === "over" && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p role="status">Time's up! You found {score} {score === 1 ? "queen" : "queens"}.</p>
            <button className="min-h-11 rounded-xl bg-highlight px-4 font-semibold text-bg" onClick={begin}>Play again</button>
          </div>
        )}
      </div>
    </section>
  );
}
