import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import useGoBack from "./useGoBack";

/* =============================================================================
  CHIKEN'S TAMALES
  Colors come from Irving's stand: the red tent, the checkered tablecloth, corn.
  1. title  2. Irving  3. what we made  4. week 7 and the receipt
  5. the afternoon in the stand  6. what I took from it
  Facts and amounts follow the final presentation and my reflection.
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };
const oswald = { fontFamily: "'Oswald', sans-serif" };
const mono = { fontFamily: "'Space Mono', monospace" };

const RED = "bg-[#b3202a]";
const CREAM = "bg-[#f7efe0]";
const CORN = "bg-[#f3b42d]";
const photo = (name) => `/work/chikens/${name}.jpg`;

const facts = [
  { label: "My part", text: "Website, marketing and photography" },
  { label: "Team", text: "Four students, with James, Ryan and Adrian" },
  { label: "When", text: "Winter and spring 2024" },
  { label: "Course", text: "Neighborhood Prosperity Initiative, BUSN 188" },
];

const receipt = [
  { item: "Square terminal", amount: "$305" },
  { item: "Kitchen fee #1", amount: "$1,750" },
  { item: "Kitchen fee #2", amount: "$945" },
];

const links = [
  { label: "Visit Irving's website", href: "https://chikenstamales.wixsite.com/home" },
  { label: "Read my full reflection", href: "/npireflection.pdf" },
];

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

// The red and white checkered tablecloth.
const Tablecloth = () => (
  <div
    aria-hidden="true"
    className="h-12 bg-[#fdf8ee] md:h-16"
    style={{
      backgroundImage: "linear-gradient(90deg, rgba(196,32,44,.62) 50%, transparent 50%), linear-gradient(rgba(196,32,44,.62) 50%, transparent 50%)",
      backgroundSize: "32px 32px",
      backgroundPosition: "center top",
    }}
  />
);

const Shell = ({ className = "", children }) => <div className={`mx-auto max-w-7xl px-6 md:px-10 ${className}`}>{children}</div>;
const Big = ({ children }) => <h2 className="text-5xl font-bold uppercase leading-[0.95] tracking-tight md:text-7xl lg:text-8xl" style={oswald}>{children}</h2>;

function StandVideo() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const toggle = () => (ref.current.paused ? ref.current.play() : ref.current.pause());
  return (
    <motion.div className="relative overflow-hidden rounded-lg" onViewportEnter={() => !still && ref.current?.play().catch(() => {})} onViewportLeave={() => ref.current?.pause()}>
      <video ref={ref} muted loop playsInline preload="metadata" aria-label="Irving dressing tamales at the stand" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="aspect-video w-full object-cover">
        <source src="/work/chikens/stand.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f7efe0] text-zinc-950 outline-none focus-visible:ring-4 focus-visible:ring-[#f3b42d]">
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </motion.div>
  );
}

function Receipt() {
  const still = useReducedMotion();
  // The outer box is what gets watched: a fully clipped element never counts as "in view".
  return (
    <motion.div initial={still ? "shown" : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.3 }} className="mx-auto w-full max-w-md">
      <motion.div variants={{ hidden: { clipPath: "inset(0 0 100% 0)" }, shown: { clipPath: "inset(0 0 0% 0)" } }} transition={{ duration: 1.4, ease: "linear" }}>
      <div className="bg-[#fffdf7] px-6 pb-10 pt-8 text-zinc-950 md:px-9 md:pt-10" style={{ ...mono, clipPath: "polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)" }}>
        <p className="text-center text-lg font-bold md:text-xl">Where the $3,000 went</p>
        <p className="mt-1 text-center text-xs text-zinc-700">Funded by Excite Credit Union</p>
        <dl className="mt-7 border-t border-dashed border-zinc-500 pt-5 text-sm md:text-base">
          {receipt.map(({ item, amount }) => (
            <div key={item} className="flex justify-between gap-4 py-1.5"><dt>{item}</dt><dd>{amount}</dd></div>
          ))}
          <div className="mt-4 flex justify-between gap-4 border-t border-dashed border-zinc-500 pt-4 text-lg font-bold md:text-xl"><dt>Total</dt><dd>$3,000</dd></div>
        </dl>
        <div className="mt-7 flex h-9" aria-hidden="true">
          <div className="bg-zinc-950" style={{ width: "10.2%" }} />
          <div className="ml-0.5 flex-1 bg-[#b3202a]" />
        </div>
        <p className="mt-2 text-xs leading-relaxed text-zinc-700">In red: about 90%, spent on keeping a kitchen.</p>
      </div>
      </motion.div>
    </motion.div>
  );
}

export default function TamalesProject() {
  const goBack = useGoBack();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen overflow-x-clip bg-zinc-950 text-[#f7efe0]" style={grotesk}>
      {/* 1. TITLE */}
      <header className={RED}>
        <Shell className="pb-12 pt-6 md:pb-16 md:pt-8">
          <button type="button" onClick={goBack} className="-ml-2 inline-flex items-center gap-2 rounded p-2 text-sm font-medium outline-none hover:text-[#f3b42d] focus-visible:ring-2 focus-visible:ring-[#f3b42d]">
            <ArrowLeft size={16} /> Back
          </button>
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
            className="mt-6 text-[24vw] font-bold uppercase leading-[0.92] tracking-tighter md:mt-8 md:whitespace-nowrap md:text-[min(calc((100vw_-_80px)/6.95),10.75rem)]"
            style={oswald}
          >
            Chiken's Tamales
          </motion.h1>
          <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
            <div className="overflow-hidden rounded-lg">
              <motion.img
                src={photo("sauce")} alt="Green salsa being poured over a tamale in a paper tray"
                initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-8">
              <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl md:leading-snug">
                We set out to help a San Jose tamale stand get found online. Then its kitchen closed.
              </p>
              <dl className="grid gap-x-8 gap-y-5 min-[480px]:grid-cols-2 lg:grid-cols-1">
                {facts.map(({ label, text }) => (
                  <div key={label}><dt className="text-sm text-[#f7dcd0]">{label}</dt><dd className="mt-0.5 font-medium">{text}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </Shell>
        <Tablecloth />
      </header>

      {/* 2. IRVING */}
      <section className={`${CREAM} py-20 text-zinc-950 md:py-32`}>
        <Shell className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16">
          <motion.div {...rise}>
            <Big>He had the regulars</Big>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-800">
              Irving Hernandez started Chiken's Tamales in 2023. He makes traditional Mexican tamales and drinks by hand and sells them from a tent at two spots in San Jose.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-800">
              When we met him, people were already coming back every week. But if you didn't happen to pass the tent, you had almost no way of knowing it was there.
            </p>
          </motion.div>
          <motion.div {...rise} className="relative pb-16 md:pb-24">
            <img src={photo("stand")} alt="Irving lifting tamales out of a large steamer pot" loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />
            <img src={photo("banner")} alt="Irving hanging the Chiken's Tamales banner on the tent" loading="lazy" className="absolute bottom-0 left-4 w-1/2 rounded-lg border-[6px] border-[#f7efe0] md:-left-10 md:border-[10px]" />
          </motion.div>
        </Shell>
      </section>

      {/* 3. WHAT WE MADE */}
      <section className="py-20 md:py-32">
        <Shell>
          <motion.div {...rise}><Big>So we made him easy to find</Big></motion.div>

          <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-12">
            <motion.img {...rise} src={photo("website")} alt="Home page of the Chiken's Tamales website" loading="lazy" className="w-full rounded-lg" />
            <motion.div {...rise}>
              <h3 className="text-2xl font-medium tracking-tight text-[#f3b42d] md:text-3xl">A website in two languages</h3>
              <p className="mt-3 leading-relaxed text-zinc-200">I built it on Wix around Irving's story, in English and Spanish, with his menu, hours and locations. We also set him up with Square so he could take card payments.</p>
            </motion.div>
          </div>

          <div className="mt-16 grid gap-8 md:mt-28 lg:grid-cols-[1fr_2fr] lg:items-end lg:gap-12">
            <motion.div {...rise} className="order-2 lg:order-1">
              <h3 className="text-2xl font-medium tracking-tight text-[#f3b42d] md:text-3xl">A place on the map</h3>
              <p className="mt-3 leading-relaxed text-zinc-200">Google and Yelp pages, so nearby searches could lead to the tent. Google wanted a video to prove the business was real, so I walked Irving through it. Instagram and Facebook linked everything together, and Facebook helped reach older customers.</p>
            </motion.div>
            <div className="order-1 lg:order-2"><StandVideo /></div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:mt-28 md:gap-6 lg:grid-cols-[1fr_1fr_1fr] lg:items-end">
            <motion.img {...rise} src={photo("tamale")} alt="A tamale topped with cream, salsa and cheese" loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
            <motion.img {...rise} src={photo("drink")} alt="Hands holding a steaming cup" loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover object-[60%_50%]" />
            <motion.div {...rise} className="col-span-2 mt-4 lg:col-span-1 lg:mt-0 lg:pl-6">
              <h3 className="text-2xl font-medium tracking-tight text-[#f3b42d] md:text-3xl">Photos that make you hungry</h3>
              <p className="mt-3 leading-relaxed text-zinc-200">I photographed the food, the stand and Irving at work, for the website and his social pages.</p>
            </motion.div>
          </div>
        </Shell>
      </section>

      {/* 4. WEEK 7 */}
      <section className={`${CORN} py-20 text-zinc-950 md:py-32`}>
        <Shell className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-20">
          <motion.div {...rise}>
            <h2 className="text-[21vw] font-bold uppercase leading-[0.88] tracking-tighter md:text-[8.5rem] lg:text-[10.5rem]" style={oswald}>Week 7</h2>
            <p className="mt-6 text-3xl font-medium leading-tight tracking-tight md:text-4xl">The commercial kitchen Irving cooked in went bankrupt.</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Without a kitchen, he couldn't legally sell. We had two or three weeks left, $3,000 to spend, and a polished plan for marketing and digital ads.</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">So the ads went out the window. Of the $3,000, we put $2,695 toward two kitchen fees so he could keep cooking, and $305 toward a Square terminal so he could take cards.</p>
          </motion.div>
          <Receipt />
        </Shell>
      </section>
      <img src={photo("kitchen")} alt="Irving preparing masa in a commercial kitchen" loading="lazy" className="h-[60vw] max-h-[44rem] w-full object-cover object-[50%_85%]" />

      {/* 5. THE AFTERNOON */}
      <section className={`${RED} py-20 md:py-32`}>
        <Shell className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.img {...rise} src={photo("irving")} alt="Irving at the stand, holding out a tray" loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover object-[45%_50%]" />
          <motion.div {...rise}>
            <p className="text-lg leading-relaxed text-[#fbe9dc]">One day I went to the farmers market to take photos and ended up staying in the stand for a couple of hours. I told Irving what it was like to move here after living in China for almost my whole life. He told me about coming to the US when he was about my age.</p>
            <p className="mt-8 text-3xl font-medium leading-tight tracking-tight md:text-5xl md:leading-[1.1]">It was really relatable since he also came knowing almost no one, and he said now at least I know him.</p>
          </motion.div>
        </Shell>
      </section>

      {/* 6. WHAT I TOOK FROM IT */}
      <section className={`${CREAM} text-zinc-950`}>
        <Shell className="grid gap-12 py-20 md:py-32 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
          <motion.div {...rise} className="order-2 lg:order-1">
            <Big>Survival comes before strategy</Big>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-800">Looking from the outside, Irving already had a pretty legitimate business, with a stable stream of weekly customers. It was only after actually working with him, especially after the kitchen went bankrupt, that I really acknowledged how difficult it is, and what an impressive job he does to manage everything.</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-800">Working in a big company might only ask for eight hours of your day. Being a small business owner has no definite "end time", and there are no department experts to call when an issue comes up. This was something our courses never taught us.</p>
          </motion.div>
          <motion.figure {...rise} className="order-1 lg:order-2">
            <img src={photo("team")} alt="Three students and Irving smiling in front of the stand" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          </motion.figure>
        </Shell>

        {/* The lines below are from my 2024 reflection, lightly trimmed. */}
        <Shell className="pb-20 md:pb-32">
          <motion.div {...rise} className="border-t-2 border-zinc-950 pt-10 md:pt-14">
            <p className="max-w-5xl text-3xl font-medium leading-tight tracking-tight md:text-5xl md:leading-[1.12]">
              Just like how you can't learn swimming in a classroom, we need to <span className="text-[#b3202a]">be out there</span> to learn how to do business.
            </p>
            <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-16">
              <div className="max-w-xl space-y-4 text-lg leading-relaxed text-zinc-800">
                <p>My first instinct with a problem is to double-check its cause. What I learned here is to go see what's happening, and try something to see if it works, before making a huge theoretical plan. Reality tends to be different from what we imagine it to be.</p>
                <p>Do not fear trying new things. But at the end of the day the goal should be realistic, and there are things we have to give up to prioritize those that matter more.</p>
              </div>
              <div className="max-w-xl">
                <p className="text-lg leading-relaxed text-zinc-800">PS: I still really miss Irving's corn tamales. They're definitely in my top 5 favorite things to eat.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {links.map(({ label, href }, i) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full border-2 px-6 py-3 font-medium outline-none transition-colors focus-visible:ring-4 focus-visible:ring-[#f3b42d] ${i === 0 ? "border-[#b3202a] bg-[#b3202a] text-[#f7efe0] hover:border-zinc-950 hover:bg-zinc-950" : "border-zinc-950 hover:bg-zinc-950 hover:text-[#f7efe0]"}`}>
                      {label} <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Shell>
        <Tablecloth />
      </section>

      {/* OTHER PROJECTS */}
      <nav aria-label="Other projects" className="bg-zinc-950">
        <Shell className="flex justify-between gap-6 py-10 pb-24 md:py-14">
          {[
            { to: "/projects/realseq", label: "Previous project", name: "GetVirtual" },
            { to: "/projects/tshirt", label: "Next project", name: "T-Shirt Startup" },
          ].map(({ to, label, name }, i) => (
            <Link key={to} to={to} className={`group rounded outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950 ${i ? "text-right" : ""}`}>
              <span className="block text-sm text-zinc-400">{label}</span>
              <span className="mt-1 inline-flex items-center gap-2 text-xl font-medium text-white transition-colors group-hover:text-lime-400 md:text-2xl">
                {i === 0 && <ArrowLeft size={18} />}{name}{i === 1 && <ArrowRight size={18} />}
              </span>
            </Link>
          ))}
        </Shell>
      </nav>
    </main>
  );
}
