import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Camera, FileText, Github, Linkedin } from "lucide-react";

/* =============================================================================
  HERO
  Phones: headline beside the photo, text below. From 560px: two columns, with
  the text under the headline and the photo running the full height beside it.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };
const photos = ["/ezheadshot.jpg", "/hobby1.jpg", "/hobby2.jpg", "/hobby3.jpg"];

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/elainezhangly", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/alegitimatekiwi?tab=repositories", Icon: Github },
  { label: "Photography", href: "https://ezhang2.myportfolio.com/", Icon: Camera },
];

export default function Hero() {
  const [hovered, setHovered] = useState(false);
  const [photo, setPhoto] = useState(0);

  useEffect(() => {
    if (!hovered) return;
    const timer = setInterval(() => setPhoto((p) => (p + 1) % photos.length), 2000);
    return () => clearInterval(timer);
  }, [hovered]);

  return (
    <main className="relative z-10 px-6 pb-10 pt-28 min-[560px]:pb-16 lg:flex lg:min-h-screen lg:items-center lg:pt-28">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-8 min-[560px]:grid-cols-2 min-[560px]:gap-x-8 min-[560px]:gap-y-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-x-16">
        <motion.h1
          className="text-[clamp(2.5rem,13vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-tight text-white min-[560px]:self-end min-[560px]:text-[min(12vw,6.75rem)] lg:text-[9rem]"
          style={oswald}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="block text-[1.25em]">
            <span className="block">Elaine{" "}</span>
            <span className="block">Zhang<span className="text-lime-400">.</span></span>
          </span>
        </motion.h1>

        <motion.div
          className="relative aspect-[3/4] w-full max-w-[200px] justify-self-end min-[560px]:row-span-2 min-[560px]:aspect-[3/5] min-[560px]:max-w-[380px] lg:max-w-none md:aspect-[3/4]"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          onMouseEnter={() => { setHovered(true); setPhoto(1); }}
          onMouseLeave={() => { setHovered(false); setPhoto(0); }}
        >
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-lime-400 md:translate-x-4 md:translate-y-4 md:rounded-[2rem]" />
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-zinc-800 md:rounded-[2rem]">
            {photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? "Elaine Zhang" : ""}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === photo ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="col-span-2 min-[560px]:col-span-1 min-[560px]:self-start"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        >
          <p className="text-xl font-medium leading-snug tracking-tight text-lime-400 lg:text-2xl" style={grotesk}>Business, data & technology</p>
          <p className="mt-3 max-w-lg leading-relaxed text-zinc-300 lg:text-lg">
            I'm graduating from Santa Clara University in June 2027 and looking for a role in tech where I get to work with both data and people, like solutions engineering, business operations or analytics.
          </p>
          <div className="mt-6 flex flex-col items-start gap-x-6 gap-y-2 text-sm font-medium lg:flex-row lg:items-center" style={grotesk}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-zinc-950 transition-colors hover:bg-lime-300"
            >
              Resume <FileText size={15} />
            </a>
            <div className="flex gap-x-5">
              {links.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 text-zinc-300 transition-colors hover:text-lime-400">
                  {label} <Icon size={15} className="hidden md:block" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
