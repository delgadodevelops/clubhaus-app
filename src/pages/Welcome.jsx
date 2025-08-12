// src/pages/Welcome.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import clubhausLogoMain from "../assets/clubhaus-logo-main.png";

export default function Welcome() {
  const nav = useNavigate();
  const [leaving, setLeaving] = useState(false);

  // Trigger the slide-up exit and mark that we came from Welcome
  const triggerExit = () => {
    if (leaving) return;
    sessionStorage.setItem("fromWelcome", "1");
    setLeaving(true);
  };

  return (
    <motion.div
      className="
        fixed inset-0 z-50 w-screen h-[100svh]
        overflow-hidden touch-none overscroll-none select-none
      "
      initial={{ y: 0 }}
      animate={{ y: leaving ? "-100%" : 0 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      onAnimationComplete={() => {
        if (leaving) nav("/home", { replace: true });
      }}
    >
      {/* Gradient background (full, immovable) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-200 via-emerald-300 to-green-600" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_20%_15%,rgba(255,255,255,0.35),transparent),radial-gradient(50%_40%_at_85%_85%,rgba(255,255,255,0.22),transparent)]" />
      </div>

      {/* Center logo */}
      <div className="h-full flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: leaving ? 0 : 1, y: leaving ? -10 : 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-4"
        >
          <img
            src={clubhausLogoMain}
            alt="Clubhaus Logo"
            className="w-72 md:w-80 h-auto drop-shadow-lg"
            draggable="false"
          />
        </motion.div>
      </div>

      {/* Swipe layer (drag anywhere up to enter) */}
      <motion.div
        className="absolute inset-0"
        drag="y"
        dragConstraints={{ top: -180, bottom: 0 }}
        dragElastic={0.08}
        onDragEnd={(_, info) => {
          if (info.offset.y < -80 || info.velocity.y < -300) triggerExit();
        }}
      />

      {/* CTA */}
      <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center pointer-events-auto">
        <motion.button
          onClick={triggerExit}
          whileTap={{ scale: 0.96 }}
          disabled={leaving}
          className="rounded-full px-5 py-2 bg-white/85 backdrop-blur text-black/80 shadow-md"
        >
          Enter
        </motion.button>

        <motion.div
          className="mt-3 flex items-center gap-2 text-black/75"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: leaving ? 0 : 1, y: leaving ? -6 : 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-sm">Swipe up to continue</span>
        </motion.div>

        <motion.div
          className="mt-1"
          animate={{ y: [0, -6, 0], opacity: leaving ? 0 : 1 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronUp className="w-6 h-6 text-black/75" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function ChevronUp(p) {
  return (
    <svg
      {...p}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 15l-6-6-6 6" />
    </svg>
  );
}
