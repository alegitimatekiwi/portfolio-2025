import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  HIPOCAMPUS INTERNSHIP
  Same layout and fonts as the Everpure page, with Hipocampus's lavender as the
  accent. The arch, sun and purple stripe come from the painted walls outside their
  centers. Never add children's names, records or photos that show their faces.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const numbers = [
  { value: "1,610", label: "evaluations cleaned" },
  { value: "7", label: "years of attendance files" },
  { value: "11", label: "childcare centers" },
  { value: "5", label: "areas of development" },
];

// Children who started below the standard for their age, from the 2024-25 impact report (rounded).
const progress = [
  { area: "Gross motor", reached: 69, improved: 25, same: 6 },
  { area: "Social", reached: 61, improved: 29, same: 10 },
  { area: "Knowledge", reached: 58, improved: 31, same: 11 },
  { area: "Fine motor", reached: 54, improved: 31, same: 15 },
  { area: "Language", reached: 53, improved: 34, same: 13 },
];
const levels = [
  { key: "reached", label: "Reached the standard", bar: "bg-[#b4b1d6] text-zinc-950" },
  { key: "improved", label: "Improved", bar: "bg-[#655e9f] text-white" },
  { key: "same", label: "No change", bar: "bg-zinc-700 text-white" },
];

const prototype = [
  { name: "Scan a QR code", text: "The child's details fill in on their own." },
  { name: "Pick from a list", text: "Dropdowns by cohort and age group, so there's less typing." },
  { name: "Use one ID", text: "Every child has their own ID, so nobody is counted twice." },
  { name: "Work offline", text: "Educators can keep going without internet." },
];

// Where each part of the presentation starts, in seconds.
const chapters = [
  { at: 10, label: "What Hipocampus does, and why we made the impact report" },
  { at: 140, label: "How educators evaluate a child" },
  { at: 200, label: "How one child ends up in the data twice" },
  { at: 230, label: "Fixing that with a QR code" },
  { at: 279, label: "Organizing the data, and too many file versions" },
  { at: 350, label: "Building the database" },
  { at: 435, label: "What I’m proud of" },
  { at: 649, label: "What I’d do differently" },
];
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// The yellow sun, half hidden behind the photo. It rises once when the page opens.
const Sun = () => {
  const still = useReducedMotion();
  return (
    <div className="absolute bottom-0 left-0 w-[70%] overflow-hidden md:-left-[16%] lg:-left-[34%] lg:w-[78%]" aria-hidden="true">
      <motion.svg viewBox="-200 -200 400 200" className="block w-full" fill="#f3c654" initial={still ? false : { y: "70%" }} animate={{ y: 0 }} transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        <path d="M-92 0 A92 92 0 0 1 92 0 Z" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d="M-7 -112 L7 -112 L11 -178 L-11 -178 Z" transform={`rotate(${-82 + i * 16.4})`} />
        ))}
      </motion.svg>
    </div>
  );
};

// The purple stripe, edge to edge. Phones show the first five shapes.
const shapes = [
  { d: "M24 2 A22 22 0 1 1 23.9 2 Z", fill: "#9ebecb" },
  { d: "M24 3 L47 46 H1 Z", fill: "#f3c654" },
  { d: "M4 46 V26 a20 20 0 0 1 40 0 V46 Z", fill: "#d2ab80" },
  { d: "M4 6 H44 V46 H4 Z", fill: "#b3b792" },
  { d: "M0 46 A24 24 0 0 1 48 46 Z", fill: "#e5d2b8" },
  { d: "M24 2 A22 22 0 1 1 23.9 2 Z", fill: "#b4b1d6" },
  { d: "M24 3 L47 46 H1 Z", fill: "#9ebecb" },
];
const Stripe = ({ className }) => (
  <div className={`relative left-1/2 w-screen -translate-x-1/2 bg-[#655e9f] px-6 ${className}`} aria-hidden="true">
    <div className="mx-auto flex h-14 max-w-6xl items-center justify-between md:h-20">
      {shapes.map(({ d, fill }, i) => (
        <svg key={i} viewBox="0 0 48 48" className={`h-7 w-7 md:h-11 md:w-11 ${i > 4 ? "hidden md:block" : ""}`}><path d={d} fill={fill} /></svg>
      ))}
    </div>
  </div>
);

// Heading on the left, text on the right, a line between parts.
const Part = ({ title, first, children }) => (
  <section className={`grid gap-4 ${first ? "" : "border-t border-zinc-700"} py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-14`}>
    <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>{title}</h2>
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{children}</div>
  </section>
);

// Outlined button that fills with lavender and nudges its arrow on hover.
const LinkButton = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[#b4b1d6] py-2.5 pl-5 pr-4 text-base font-medium text-[#b4b1d6] outline-none transition-colors duration-300 hover:bg-[#b4b1d6] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white" style={grotesk}>
    {children}
    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </a>
);

export default function HipocampusProject() {
  const video = useRef(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const playFrom = (seconds) => {
    const v = video.current;
    const go = () => { v.currentTime = seconds; v.play().catch(() => {}); };
    if (v.readyState > 0) go();
    else { v.addEventListener("loadedmetadata", go, { once: true }); v.load(); }
    v.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#b4b1d6]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <h1 className="text-6xl font-bold uppercase leading-none tracking-tighter text-[#b4b1d6] sm:text-7xl lg:text-8xl xl:text-9xl" style={oswald}>
            Hipocampus<span className="ml-[0.07em] text-[#f3c654]">.</span>
          </h1>
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>Analytics &amp; Operations Intern</p>
            <p>With the Miller Center for Global Impact</p>
            <p className="text-zinc-400">July 2025 - Sept 2025, Santa Clara, CA</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] md:gap-12">
          <div className="order-last flex flex-col justify-between gap-12 pb-2 pt-10 md:order-first md:pb-14 md:pt-0">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-4xl lg:leading-snug" style={grotesk}>
              I helped a childcare organization in Mexico show how its children are growing, and made that easier to track.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-zinc-400">{label}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-[#b4b1d6] md:text-5xl" style={grotesk}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <div className="relative md:h-full">
              <Sun />
              <img src="/work/hipocover.jpg" alt="Hipocampus educators laughing together around a long table during a team session" className="relative ml-auto aspect-[4/5] w-[78%] rounded-t-full object-cover object-bottom sm:w-[60%] md:h-full md:w-[88%]" />
            </div>
            <Stripe className="md:hidden" />
          </div>
        </div>
        <Stripe className="hidden md:block" />

        <Part title="The task" first>
          <p>
            I interned through the Miller Center for Global Impact, one of Santa Clara University&rsquo;s Centers of
            Distinction. They support social entrepreneurs around the world who are working to end poverty, with a focus on
            women&rsquo;s economic power and climate resilience.
          </p>
          <p>
            Hipocampus is one of the many social enterprises they&rsquo;ve worked with. It&rsquo;s a certified B Corp in
            Mexico that gives working families access to affordable, high-quality childcare and early education. I worked with
            their team remotely, from Santa Clara.
          </p>
          <p>
            Their educators regularly check how each child is developing, but recording, analyzing and reporting it was all
            done by hand. My job was to help them show their impact, and to make the process easier.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="https://millercenterglobal.org/">Visit the Miller Center</LinkButton>
            <LinkButton href="https://www.hipocampus.mx">Visit Hipocampus</LinkButton>
          </div>
        </Part>
        <Part title="Hearing their stories">
          <p>
            My favorite part was hearing the founders&rsquo; stories about the parents, why they started Hipocampus, and how
            much it means to the children and to them.
          </p>
          <p>
            It was also really fun to learn how they evaluate a child&rsquo;s growth through their program, and to pick up
            more domain knowledge along the way.
          </p>
        </Part>
        <Part title="Cleaning the data">
          <p>
            The evaluations were typed in by hand, so a typo or a missing accent could turn one child into two. I used R and
            Excel to clean 1,610 evaluations, fix the duplicates and match them with 7 years of attendance files.
          </p>
          <p>
            I also learned a lot about keeping files organized. We had a version 1, a version 2, a version 2 final, and a
            &ldquo;version 2 final, use this please&rdquo;!
          </p>
        </Part>

        <section className="border-t border-zinc-700 py-10 md:py-14">
          <div className="grid gap-4 md:grid-cols-[1fr_1.7fr] md:gap-12">
            <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>What we found</h2>
            <div className="max-w-2xl space-y-4">
              <p className="text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">
              Another intern and I put everything together in the 2024-25 impact report. Of the children who started below the standard for their
              age, more than half had reached it by their latest evaluation, in all five areas.
              </p>
              <div className="pt-2">
                <LinkButton href="https://www.canva.com/design/DAGwiSODb8c/4HtFJNsLLGgoSUm07ZGx8g/view">View the impact report</LinkButton>
                <p className="mt-3 text-balance text-sm leading-relaxed text-zinc-400">
                  This is a snapshot of what we shared with the founder. The founder&rsquo;s note was left for their team to fill in.
                </p>
              </div>
            </div>
          </div>
          <figure className="mt-8 md:mt-10">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300">
              {levels.map(({ key, label, bar }) => (
                <li key={key} className="flex items-center gap-2"><span className={`h-3 w-3 rounded-sm ${bar}`} />{label}</li>
              ))}
            </ul>
            <div className="mt-6 space-y-4 md:space-y-3">
              {progress.map((row) => (
                <div key={row.area} className="grid gap-1.5 md:grid-cols-[8rem_1fr] md:items-center md:gap-4">
                  <p className="text-sm font-medium text-white md:text-base" style={grotesk}>{row.area}</p>
                  <div className="flex gap-0.5">
                    {levels.map(({ key, label, bar }) => (
                      <div key={key} className={`flex h-9 items-center overflow-hidden text-xs font-medium first:rounded-l last:rounded-r sm:text-sm ${key === "same" ? "justify-center" : "pl-2.5"} ${bar}`} style={{ width: `${row[key]}%` }}>
                        <span className="sr-only">{label}: </span>{row[key]}{key === "reached" && "%"}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-400">
              Share of children who started below the standard for their age. This shows how they progressed, but it can&rsquo;t
              tell us how much of it came from Hipocampus alone.
            </figcaption>
          </figure>
        </section>

        <Part title="Making it easier">
          <p>
            I also wanted to stop the errors where they start, so I built a prototype app for recording evaluations. I compared different platforms and chose Google AppSheet, because it works offline for centers in rural areas.
          </p>
          <p>It was projected to cut manual intake time by 50%.</p>
          <p>
            I also brought the same problem to my database class, where our group designed a database modeled on Hipocampus&rsquo;s
            records and wrote SQL queries to show how it could be used.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="/omis105.pdf">Read the class report</LinkButton>
            <LinkButton href="https://docs.google.com/spreadsheets/d/1SVG-ee6_uaIEoLlg31zDoT-c9R3mgYb6gt_PayOvWRI/edit?usp=sharing">See the data dictionary</LinkButton>
          </div>
        </Part>
        <div className="pb-10 md:pb-14">
          <p className="text-base text-zinc-300 md:text-lg">With the prototype, educators could:</p>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {prototype.map(({ name, text }) => (
              <div key={name}>
                <dt className="font-medium text-[#b4b1d6]" style={grotesk}>{name}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-400 md:text-base">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Part title="What I learned">
          <p>
            The impact report was mostly for families, and if you just show parents the data, it doesn&rsquo;t really make
            much sense to them. The same data point can also mean very different things without context.
          </p>
          <p>
            So I was constantly asking for more context. I had to understand the field myself before I could explain what a score means for a
            child.
          </p>
          <p>
            If I did this again, I would schedule regular check-ins right away, ask deeper questions, and not be afraid to ask
            for the materials I need.
          </p>
        </Part>

        <section className="grid items-start gap-8 border-t border-zinc-700 pt-10 md:pt-14 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div>
            <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>Final presentation</h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">
              I shared my work with the Miller Center in December 2025, with a few features I added after the internship. Feel free
              to click on a timestamp to jump to each section!
            </p>
          </div>
          <video ref={video} className="aspect-video w-full scroll-mt-6 rounded-2xl bg-zinc-900 object-cover lg:row-span-2" controls preload="none" poster="/work/hipocampus/presentation.jpg">
            <source src="/Fall Intern Final Presentations.mp4" type="video/mp4" />
          </video>
          <ol className="-mt-2 lg:-mt-4">
            {chapters.map(({ at, label }) => (
              <li key={at}>
                <button type="button" onClick={() => playFrom(at)} className="group grid w-full grid-cols-[3.75rem_1fr] rounded py-1.5 text-left text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-white md:text-base">
                  <span className="font-medium tabular-nums text-[#b4b1d6]" style={grotesk}>{clock(at)}</span>
                  <span className="text-zinc-300 transition-colors group-hover:text-white">{label}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
