// src/shell/App.jsx
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import bgWide from "../assets/golf-bg.png";
import logoHoriz from "../assets/clubhaus-logo-horizontal.png";

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // TEMP: Force redirect to Welcome on hard refresh
  useEffect(() => {
    const navEntry = performance.getEntriesByType?.("navigation")?.[0] || null;
    const isReload =
      (navEntry && navEntry.type === "reload") ||
      (performance &&
        performance.navigation &&
        performance.navigation.type === 1);

    if (isReload && pathname !== "/") {
      navigate("/", { replace: true });
    }
  }, []); // run once

  // Read "fromWelcome" to coordinate entrance animations
  const fromWelcome = useMemo(
    () =>
      typeof window !== "undefined" &&
      sessionStorage.getItem("fromWelcome") === "1",
    []
  );

  return (
    <div className="min-h-[100dvh] relative font-ui">
      {/* Fullscreen background */}
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-right"
          style={{ backgroundImage: `url(${bgWide})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      {pathname !== "/" && (
        <div className="fixed top-3 left-1/2  -translate-x-1/2 z-20">
          <div className="  ">
            <img
              src={logoHoriz}
              alt="Clubhaus"
              className="w-[132px] h-auto md:w-[160px]"
              draggable="false"
            />
          </div>
        </div>
      )}
      {/* Page content */}
      <main className="min-h-[100dvh] pb-[120px] px-4">
        <div className="mx-auto w-full max-w-md pt-6">
          <Outlet />
        </div>
      </main>

      {/* Floating bottom nav (hidden on Welcome "/") */}
      {pathname !== "/" && (
        <BottomNav pathname={pathname} fromWelcome={fromWelcome} />
      )}
    </div>
  );
}

function BottomNav({ pathname, fromWelcome }) {
  const items = [
    { to: "/home", icon: HomeIcon, active: pathname === "/home" },
    {
      to: "/round/new",
      icon: CardIcon,
      active: pathname.startsWith("/round") || pathname === "/history",
    },
    {
      to: "/profile",
      icon: UserIcon,
      active: pathname === "/profile" || pathname === "/settings",
    },
  ];

  return (
    <nav className="fixed bottom-4 left-0 right-0 z-20">
      <div className="mx-auto max-w-md px-4 pb-[calc(10px+env(safe-area-inset-bottom))]">
        <motion.ul
          className="grid grid-cols-3 gap-4 justify-items-center"
          initial={{ opacity: fromWelcome ? 0 : 1, y: fromWelcome ? 12 : 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            ease: "easeOut",
            delay: fromWelcome ? 0.35 : 0,
          }}
        >
          {items.map(({ to, icon: Icon, active }) => (
            <Tab key={to} to={to} Icon={Icon} active={active} />
          ))}
        </motion.ul>
      </div>
    </nav>
  );
}

function Tab({ to, Icon, active }) {
  return (
    <li className="flex items-center justify-center">
      <NavLink to={to}>
        <motion.div
          whileTap={{ scale: 0.92 }}
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`relative w-16 h-16 rounded-full flex items-center justify-center select-none
            ${
              active
                ? "bg-lime-400 text-black shadow-[0_10px_24px_rgba(132,204,22,0.45)] ring-2 ring-white/60"
                : "bg-white/90 text-black/80 border border-black/10 hover:bg-white"
            }`}
        >
          {active && (
            <span className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-lime-400/40 blur-2xl" />
          )}
          <motion.div
            key={active ? "on" : "off"}
            initial={{ scale: active ? 0.95 : 1 }}
            animate={{ scale: active ? 1.08 : 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            <Icon className="w-7 h-7" />
          </motion.div>
        </motion.div>
      </NavLink>
    </li>
  );
}

/* Modern inline icons */
function HomeIcon(p) {
  return (
    <svg
      {...p}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path d="M3 9.5L12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z" />
    </svg>
  );
}
function CardIcon(p) {
  return (
    <svg
      {...p}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}
function UserIcon(p) {
  return (
    <svg
      {...p}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M20 21c0-4-4-7-8-7s-8 3-8 7" />
    </svg>
  );
}
