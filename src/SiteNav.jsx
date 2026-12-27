import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

/* =============================================================================
  SITE MENU
  Full width at the top of the page; becomes a floating bar once you scroll.
  The section you are in stays underlined. Projects and Experience open a panel.
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

// In page order: the underline follows the last section scrolled past.
const nav = [
  { id: "about", label: "About" },
  {
    id: "projects",
    label: "Projects",
    heading: "What I've built and analyzed",
    all: "All projects",
    items: [
      { label: "Brand Strategies", note: "Irving's Chicken Tamales", to: "/projects/tamales" },
      { label: "Project Managing", note: "RealSeq BioTech and Hale.Nani.Kai", to: "/projects/realseq" },
      { label: "SCU Content Creation", note: "International student recruitment", to: "/projects/scu-content" },
      { label: "Econometric Projects", note: "Wages, crime rates and gender equality", to: "/projects/econometrics" },
      { label: "T-Shirt Startup", note: "Original comic art, profits donated", to: "/projects/tshirt" },
    ],
  },
  {
    id: "experiences",
    label: "Experience",
    heading: "Where I've worked and led",
    all: "All experience",
    items: [
      { label: "Featured Roles", note: "The work I'm proudest of", href: "#featured-roles" },
      { label: "Internships", note: "Real estate tech and retail", href: "#internships" },
      { label: "On-Campus Jobs", note: "Teaching, admissions and photography", href: "#campus-jobs" },
      { label: "Clubs & Programs", note: "Leadership and community", href: "#clubs" },
    ],
  },
  { id: "interests", label: "Beyond Work" },
];

const SHAPES = [
  "circle(50%)",
  "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
  "polygon(35% 0, 65% 0, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0 65%, 0 35%, 35% 35%)",
  "polygon(50% 0, 100% 100%, 0 100%)",
  "inset(8%)",
];

function useActiveSection() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const ids = [...nav.map((n) => n.id), "contact"];
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // The last section may be too short to reach the line.
      const { scrollHeight } = document.documentElement;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 4) current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

function PanelItem({ item, index, onPick }) {
  const Tag = item.to ? Link : "a";
  return (
    <li className="border-b border-white/10 last:border-0">
      <Tag
        {...(item.to ? { to: item.to } : { href: item.href })}
        onClick={onPick}
        className="group/item flex items-center gap-3 rounded-xl px-3 py-3 outline-none transition-colors duration-200 hover:bg-white/[0.07] focus-visible:bg-white/[0.07]"
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 bg-lime-400 transition-transform duration-300 group-hover/item:rotate-90 group-hover/item:scale-125"
          style={{ clipPath: SHAPES[index % SHAPES.length] }}
        />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-medium leading-snug text-white transition-colors group-hover/item:text-lime-400">{item.label}</span>
          <span className="block text-xs leading-snug text-zinc-400">{item.note}</span>
        </span>
        <ArrowRight
          size={16}
          className="-translate-x-2 text-lime-400 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100"
        />
      </Tag>
    </li>
  );
}

function Underline({ on }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-lime-400 transition-transform duration-300 group-hover/link:scale-x-100 ${on ? "scale-x-100" : "scale-x-0"}`}
    />
  );
}

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null); // id of the open desktop panel
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);
  const active = useActiveSection();
  const progress = useSpring(useScroll().scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setMobileOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // A short delay on closing lets the pointer travel from the menu to the panel.
  const show = (id) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };
  const close = () => {
    clearTimeout(closeTimer.current);
    setOpen(null);
    setMobileOpen(false);
  };

  const panel = nav.find((n) => n.id === open);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4" style={grotesk}>
      <motion.div className="absolute inset-x-0 top-0 h-0.5 origin-left bg-lime-400" style={{ scaleX: progress }} />

      <div
        className={`pointer-events-auto relative w-full transition-[max-width,margin] duration-500 ease-out ${
          scrolled ? "mt-3 max-w-[800px]" : "mt-0 max-w-[1296px]"
        }`}
        onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      >
        <nav
          aria-label="Main"
          className={`flex items-center justify-between rounded-full border transition-all duration-500 ease-out ${
            scrolled
              ? "border-white/10 bg-zinc-900/80 py-2 pl-6 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              : "border-transparent px-2 py-5"
          }`}
        >
          {/* Hidden at the top, where the hero already shows the name */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              close();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`shrink-0 text-xl font-bold uppercase tracking-tighter text-white transition-opacity duration-300 ${!scrolled ? "pointer-events-none opacity-0" : ""}`}
            tabIndex={!scrolled ? -1 : undefined}
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            Elaine Zhang<span className="text-lime-400">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {nav.map(({ id, label, items }) => (
              <div
                key={id}
                className="flex items-center gap-1"
                onPointerEnter={(e) => e.pointerType === "mouse" && (items ? show(id) : setOpen(null))}
              >
                <a
                  href={`#${id}`}
                  onClick={close}
                  aria-current={active === id ? "location" : undefined}
                  className="group/link relative whitespace-nowrap text-sm font-medium text-white"
                >
                  {label}
                  <Underline on={active === id || open === id} />
                </a>
                {items && (
                  <button
                    type="button"
                    aria-label={`Show ${label.toLowerCase()} menu`}
                    aria-expanded={open === id}
                    onClick={() => show(id)}
                    className="-mr-2 p-1 text-zinc-300"
                  >
                    <ChevronDown size={14} className={`transition-transform duration-300 ${open === id ? "rotate-180 text-lime-400" : ""}`} />
                  </button>
                )}
              </div>
            ))}
            <a
              href="#contact"
              onClick={close}
              onPointerEnter={() => setOpen(null)}
              aria-current={active === "contact" ? "location" : undefined}
              className="group flex items-center gap-3 rounded-full bg-lime-400 py-1 pl-4 pr-1 text-sm font-medium text-zinc-950"
            >
              Contact
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-white transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={14} />
              </span>
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-400 text-zinc-950 md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Desktop panel */}
        <AnimatePresence>
          {panel?.items && (
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onPointerEnter={() => clearTimeout(closeTimer.current)}
              className="absolute right-0 top-full hidden w-[680px] max-w-full pt-2 md:block"
            >
              <div className="flex rounded-3xl border border-white/10 bg-zinc-900 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <div className="flex w-[34%] flex-col justify-between border-r border-white/10 p-3 pr-6">
                  <p className="text-2xl font-medium leading-tight tracking-tight text-white">
                    {panel.heading}<span className="text-lime-400">.</span>
                  </p>
                  <a
                    href={`#${panel.id}`}
                    onClick={close}
                    className="group/all mt-8 inline-flex items-center gap-2 self-start border-b border-white pb-1 text-sm font-medium text-white transition-colors hover:border-lime-400 hover:text-lime-400"
                  >
                    {panel.all}
                    <ArrowRight size={14} className="transition-transform group-hover/all:translate-x-1" />
                  </a>
                </div>
                <ul className="flex-1 pl-4">
                  {panel.items.map((item, i) => (
                    <PanelItem key={item.label} item={item} index={i} onPick={close} />
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phone menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-white/10 bg-zinc-900 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.5)] md:hidden"
            >
              {[...nav, { id: "contact", label: "Contact" }].map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={close}
                  aria-current={active === id ? "location" : undefined}
                  className={`flex items-center justify-between border-b border-white/10 px-3 py-4 text-xl font-medium last:border-0 ${active === id ? "text-lime-400" : "text-white"}`}
                >
                  {label}
                  <ArrowRight size={18} className="text-lime-400" />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
