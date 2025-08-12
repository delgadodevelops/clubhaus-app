// src/pages/Home.jsx
import { useEffect, useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { motion } from "framer-motion";
import clubhausClassicImg from "../assets/clubhaus-classic.png";
import vegasImg from "../assets/vegas.png";
import wolfImg from "../assets/wolf.png";
import worstBallImg from "../assets/worst-ball.png";
import bestBallImg from "../assets/best-ball.png";
import skinsImg from "../assets/skins.png";

export default function Home() {
  const games = [
    {
      key: "classic",
      name: "Clubhaus Classic",
      players: "1–4 Players",
      desc: "Standard stroke play for a full round.",
      art: clubhausClassicImg,
    },
    {
      key: "vegas",
      name: "Vegas",
      players: "2v2 Teams",
      desc: "Team game — big swings per hole.",
      art: vegasImg,
    },
    {
      key: "wolf",
      name: "Wolf",
      players: "3–4 Players",
      desc: "Rotate as Wolf, hunt solo or team up.",
      art: wolfImg,
    },
    {
      key: "worstball",
      name: "Worst Ball",
      players: "2–4 Players",
      desc: "Hit two, worst one counts.",
      art: worstBallImg,
    },
    {
      key: "bestball",
      name: "Best Ball",
      players: "2–4 Players",
      desc: "Everyone plays; best score counts.",
      art: bestBallImg,
    },
    {
      key: "skins",
      name: "Skins",
      players: "2–4 Players",
      desc: "Win the hole, take the skin.",
      art: skinsImg,
    },
  ];

  const onSelect = (g) => {
    console.log("Selected:", g.key);
  };

  return (
    <div className="relative">
      {/* TEXT-ONLY HERO */}
      <div className="pt-5 px-4">
        <HeroWelcome />
      </div>

      {/* Your existing fixed carousel */}
      <div className="fixed left-0 right-0 bottom-[110px] md:bottom-[120px] px-4">
        <div className="mx-auto w-full max-w-md">
          <Swiper
            slidesPerView={1.1}
            centeredSlides
            spaceBetween={16}
            className="pb-2"
            style={{ overflow: "visible" }}
          >
            {games.map((g) => (
              <SwiperSlide key={g.key} className="overflow-visible isolate">
                <GameCard game={g} onSelect={() => onSelect(g)} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* spacer so tiny screens can scroll */}
      <div className="h-[60vh]" />
    </div>
  );
}

function GameCard({ game, onSelect }) {
  return (
    <div className="relative h-[240px] md:h-[280px] overflow-visible isolate">
      {game.art && (
        <>
          <img
            src={game.art}
            alt=""
            className="absolute -top-20 -right-6 w-64 h-64 object-contain drop-shadow-2xl pointer-events-none z-50"
          />
          <div className="absolute top-[42px] -right-2 w-32 h-10 rounded-full bg-black/20 blur-xl pointer-events-none z-40" />
        </>
      )}

      <div className="absolute inset-0 rounded-[28px] bg-white shadow-xl p-5 flex flex-col justify-end z-10">
        <div className="my-3">
          <h2 className="text-[20px] md:text-[22px] font-display font-bold text-gray-900">
            {game.name}
          </h2>
          <p className="text-xs text-gray-500">{game.desc}</p>
        </div>
        <button
          onClick={onSelect}
          className="w-full rounded-full py-2.5 font-display font-semibold text-black bg-lime-400 shadow-md active:scale-95 transition"
        >
          Select
        </button>
      </div>
    </div>
  );
}

function HeroWelcome() {
  const firstName = useFirstName(); // e.g., "David"
  const prefix = "Welcome back, ";
  const target = prefix + firstName;

  // ---- Speed controls ----
  const SPEED_PREFIX = 85; // lower = faster
  const SPEED_NAME = 50; // lower = faster
  const START_DELAY = 150; // initial pause before typing (ms)
  // ------------------------

  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (i === 0 && START_DELAY > 0) {
      const d = setTimeout(() => setI(1), START_DELAY);
      return () => clearTimeout(d);
    }

    if (i >= target.length) {
      setDone(true);
      return;
    }

    const inPrefix = i <= prefix.length;
    const speed = inPrefix ? SPEED_PREFIX : SPEED_NAME;

    const t = setTimeout(() => setI((v) => v + 1), speed);
    return () => clearTimeout(t);
  }, [i, target.length, prefix.length, SPEED_PREFIX, SPEED_NAME, START_DELAY]);

  const shown = target.slice(0, i);
  const shownPrefix = shown.slice(0, Math.min(i, prefix.length));
  const shownName = i > prefix.length ? shown.slice(prefix.length) : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mx-auto w-full max-w-md pl-4"
      style={{ marginTop: "40px" }}
    >
      <h1
        className="text-5xl font-display font-extrabold tracking-tight"
        style={{ textShadow: "0 2px 6px rgba(0,0,0,0.5)" }}
      >
        <span className="align-middle text-white">{shownPrefix}</span>
        <span className="align-middle text-lime-400">{shownName}</span>
      </h1>

      <h2
        className="text-2xl font-display font-bold tracking-tight mt-1"
        style={{ textShadow: "0 2px 6px rgba(0,0,0,0.5)" }}
      >
        <span className="text-white/80">Ready to </span>
        <span className="text-lime-400">tee off?</span>
      </h2>
    </motion.div>
  );
}

/* Pull first name from localStorage (set after sign-up/profile) */
function useFirstName() {
  try {
    const raw = localStorage.getItem("profile:firstName");
    const name = (raw || "").trim();
    if (!name) return "David";
    return name.split(" ")[0];
  } catch {
    return "Golfer";
  }
}
