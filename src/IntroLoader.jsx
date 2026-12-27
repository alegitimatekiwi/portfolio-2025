import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* =============================================================================
  INTRO LOADER
  Plays once per visit on the home page: a lime wave rises over the dark
  screen, the name appears, then the lime sweeps up to reveal the site.
  Click anywhere to skip. Skipped entirely for reduced-motion visitors.
  =============================================================================
*/

const SEEN_KEY = "introSeen";
const RISE = 1.1;   // seconds for the wave to fill the screen
const HOLD = 1.0;   // seconds the name stays on screen
const EXIT = 0.7;   // seconds for the sweep up

// Whether the intro should play on this page load.
export function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

// A wavy top edge, drawn twice side by side so it can scroll seamlessly.
const WAVE_PATH =
  "M0 40 C 150 0, 350 0, 500 40 S 850 80, 1000 40 S 1350 0, 1500 40 S 1850 80, 2000 40 V 80 H 0 Z";

export default function IntroLoader({ onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage blocked: intro may replay, which is harmless */
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setVisible(false), (RISE + HOLD) * 1000);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        onDone?.();
      }}
    >
      {visible && (
        <motion.div
          key="intro"
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[10000] overflow-hidden bg-zinc-950"
          exit={{ y: "-100%" }}
          transition={{ duration: EXIT, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          {/* Rising lime liquid with a moving wave on top */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-full bg-lime-400"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: RISE, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute bottom-full left-0 h-16 w-full overflow-hidden">
              <motion.svg
                viewBox="0 0 2000 80"
                preserveAspectRatio="none"
                className="h-full w-[200%] fill-lime-400"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 1.6, ease: "linear", repeat: Infinity }}
              >
                <path d={WAVE_PATH} />
              </motion.svg>
            </div>
          </motion.div>

          {/* Name and tagline */}
          <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-zinc-950">
            <motion.h1
              className="text-6xl font-bold uppercase leading-none tracking-tighter md:text-8xl"
              style={{ fontFamily: "'Oswald', sans-serif" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: RISE - 0.25, duration: 0.5, ease: "easeOut" }}
            >
              Elaine Zhang
            </motion.h1>
            <motion.p
              className="mt-4 text-xs font-bold uppercase tracking-[0.3em] md:text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: RISE + 0.1, duration: 0.5 }}
            >
              Business · Data · Technology
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
