import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, LayoutDashboard, LayoutGrid } from "lucide-react";

/* =============================================================================
  PROJECTS: MOSAIC / GRID
  To add photos to a project, drop them in public/work and list them in
  `images`. The first is the cover; the rest play while the card is hovered.
  =============================================================================
*/
const projects = [
  {
    title: "Econometrics in R & Stata",
    category: "Research",
    description: "Regression studies on minimum wage and employment, sporting events and crime, and gender equality in Africa.",
    images: ["/work/econometrics.jpg"],
    link: "/projects/econometrics",
  },
  {
    title: "GetVirtual Client Work",
    category: "Social Media",
    description: "Strategizing for RealSeq BioTech and Hale.Nani.Kai Vacation Rental.",
    images: ["/work/getvirtual.jpg", "/work/beatthelock.jpg"],
    link: "/projects/realseq",
  },
  {
    title: "SCU Content Creation",
    category: "Marketing & CRM",
    description: "Created 10+ unique articles, administered Slate CRM, and spearheaded a WeChat platform launch for international student recruitment.",
    images: ["https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop"],
    link: "/projects/scu-content",
  },
  {
    title: "Chiken's Tamales",
    category: "Website Building",
    description: "A website, photos and a new kitchen for a San Jose tamale stand.",
    images: ["/work/irving1.jpg", "/work/tamale.jpg", "/work/tamales.jpg"],
    link: "/projects/tamales",
  },
  {
    title: "T-Shirt Startup",
    category: "Entrepreneurship",
    description: "Founded an online store for original comic T-shirts. Donated 100% of profits to support gender equality in rural Sichuan.",
    images: ["https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1000&auto=format&fit=crop"],
    link: "/projects/tshirt",
  },
];

// Reserved spots for projects still being written. They show only on the local
// preview, never on the live site. Replace each with a real entry above.
const upcoming = import.meta.env.DEV
  ? [{ title: "INFORMS project" }, { title: "INFORMS event" }]
  : [];

// Mosaic placement on a 12-column grid, by number of projects, so every row is
// full. Phones: one wide card, then pairs. Tablets: 3 across. Desktop: 4.
const MOSAIC = {
  5: [
    "col-span-12 md:col-span-8 lg:col-span-6",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 md:col-span-4 lg:col-span-6",
    "col-span-6 md:col-span-4 lg:col-span-6",
  ],
  6: [
    "col-span-12 md:col-span-6",
    "col-span-6 lg:col-span-3",
    "col-span-6 lg:col-span-3",
    "col-span-6 lg:col-span-4",
    "col-span-6 lg:col-span-4",
    "col-span-12 md:col-span-6 lg:col-span-4",
  ],
  7: [
    "col-span-12 md:col-span-8 lg:col-span-6",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 md:col-span-4 lg:col-span-3",
    "col-span-6 lg:col-span-3",
    "col-span-6 lg:col-span-3",
  ],
};

// Grid view: equal cards, with a short last row centered.
const GRID_CARD =
  "w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]";

const PHOTO_MS = 1300;

function MosaicCard({ project, placement, featured }) {
  const { title, category, description, images, link } = project;
  const [active, setActive] = useState(false);
  const [photo, setPhoto] = useState(0);

  // While hovered or focused, step through the project's photos.
  useEffect(() => {
    if (!active || images.length < 2) return;
    const next = () => setPhoto((p) => (p + 1) % images.length);
    const first = setTimeout(next, 350);
    const timer = setInterval(next, PHOTO_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      setPhoto(0);
    };
  }, [active, images.length]);

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={placement}
    >
      <Link
        to={link}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="group flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950"
      >
        <div
          className={`relative w-full flex-none overflow-hidden md:flex-1 rounded-2xl border border-white/10 bg-zinc-900 ${
            featured ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === 0 ? title : ""}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.04] ${
                i === photo ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Description slides up on hover (desktop) */}
          <div className="absolute inset-x-0 bottom-0 hidden translate-y-3 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent p-5 pr-20 pt-20 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block">
            <p className={`leading-relaxed text-zinc-100 ${featured ? "max-w-md text-base" : "text-sm"}`}>
              {description}
            </p>
          </div>

          {images.length > 1 && (
            <div className="absolute left-4 top-4 hidden gap-1.5 opacity-0 transition-opacity group-hover:opacity-100 md:flex" aria-hidden="true">
              {images.map((src, i) => (
                <span key={src} className={`h-1 rounded-full transition-all ${i === photo ? "w-5 bg-lime-400" : "w-2 bg-white/60"}`} />
              ))}
            </div>
          )}

          <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f2ea] text-zinc-950 transition-all duration-300 group-hover:-rotate-45 group-hover:bg-lime-400 md:bottom-4 md:right-4 md:h-11 md:w-11">
            <ArrowRight size={16} />
          </span>
        </div>

        <p className="mt-4 text-[10px] text-zinc-400 md:text-xs" style={{ fontFamily: "'Space Mono', monospace" }}>
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lime-400 align-middle" />
          {category}
        </p>
        <h3
          className={`mt-1 md:min-h-10 font-medium leading-tight tracking-tight text-white ${featured ? "text-xl md:text-3xl" : "text-base md:text-xl"}`}
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="bg-gradient-to-r from-lime-400 to-lime-400 bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
            {title}
          </span>
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400 md:hidden">{description}</p>
      </Link>
    </motion.div>
  );
}

function UpcomingCard({ title, placement }) {
  return (
    <motion.div layout="position" className={placement}>
      <div className="flex h-full flex-col">
        <div className="flex aspect-[4/3] w-full flex-none items-center justify-center rounded-2xl border border-dashed border-zinc-600 p-4 text-center text-xs text-zinc-400 md:flex-1">
          Photos and details to come
        </div>
        <p className="mt-4 text-[10px] text-zinc-400 md:text-xs" style={{ fontFamily: "'Space Mono', monospace" }}>
          Preview only
        </p>
        <h3 className="mt-1 text-base font-medium leading-tight tracking-tight text-zinc-300 md:min-h-10 md:text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function ProjectMosaic({ heading }) {
  const [view, setView] = useState("mosaic");
  const mosaic = view === "mosaic";
  const items = [...projects, ...upcoming];
  const placementFor = (i) =>
    mosaic ? MOSAIC[items.length]?.[i] ?? "col-span-6 md:col-span-4 lg:col-span-3" : GRID_CARD;
  const options = [
    { id: "mosaic", label: "Mosaic", Icon: LayoutDashboard },
    { id: "grid", label: "Grid", Icon: LayoutGrid },
  ];

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-5 border-b border-white/10 pb-5 md:mb-12">
        {heading}
        <div className="flex gap-2" role="group" aria-label="Project layout">
        {options.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            aria-pressed={view === id}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              view === id
                ? "border-lime-400 bg-lime-400 text-zinc-950"
                : "border-zinc-700 text-zinc-300 hover:border-zinc-400 hover:text-white"
            }`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
        </div>
      </div>

      <div
        id="project-cards"
        className={`gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12 ${
          mosaic ? "grid grid-cols-12" : "flex flex-wrap justify-center"
        }`}
      >
        {items.map((item, i) =>
          item.link ? (
            <MosaicCard key={item.link} project={item} placement={placementFor(i)} featured={mosaic && i === 0} />
          ) : (
            <UpcomingCard key={item.title} title={item.title} placement={placementFor(i)} />
          )
        )}
      </div>
    </>
  );
}
