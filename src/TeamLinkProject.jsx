import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  TEAMLINK INTERNSHIP
  Same layout and fonts as the other company pages, with a palette from
  TeamLink's 2024 banners: black and white, Sydney Harbour teal and sunset peach. The map pin comes from the "I" in their logo. Facts come from Elaine's
  LinkedIn post and resume. Never use anything from the internal demo portal.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const numbers = [
  { value: "5,000+", label: "users segmented" },
  { value: "250+", label: "agents at the event I photographed" },
  { value: "10", label: "CGI vendors compared" },
  { value: "5", label: "weeks in Sydney" },
];

const stops = [
  { name: "Developers", text: "build the homes" },
  { name: "Agencies", text: "manage what's for sale" },
  { name: "Agents", text: "match buyers with a home" },
  { name: "Clients", text: "get the keys" },
];

const pinPath = "M20 0 C8.9 0 0 8.9 0 20 C0 33 20 56 20 56 C20 56 40 33 40 20 C40 8.9 31.1 0 20 0 Z M20 12 A8 8 0 1 1 19.9 12 Z";

// Peach sky fading into teal water, like the harbour on their banners.
const Sunset = ({ id, across }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2={across ? "1" : "0"} y2={across ? "0" : "1"}>
      <stop offset="0" stopColor="#f0a582" />
      <stop offset="0.35" stopColor="#e9b79c" />
      <stop offset="1" stopColor="#5f9ea0" />
    </linearGradient>
  </defs>
);

// The title, with the "I" as a map pin that drops in once.
const Title = () => {
  const still = useReducedMotion();
  return (
    <h1 className="flex items-end text-6xl font-bold uppercase leading-none tracking-tighter text-white sm:text-7xl lg:text-8xl xl:text-9xl" style={oswald}>
      <span className="sr-only">TeamLink</span>
      <span aria-hidden="true">Teaml</span>
      <motion.svg viewBox="0 0 40 56" className="mx-[0.05em] mb-[0.03em] h-[0.86em] w-auto" aria-hidden="true" initial={still ? false : { y: "-60%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.35 }}>
        <Sunset id="title-sunset" />
        <path fillRule="evenodd" d={pinPath} fill="url(#title-sunset)" />
      </motion.svg>
      <span aria-hidden="true">nk<span className="ml-[0.07em] text-[#f0a582]">.</span></span>
    </h1>
  );
};

// Heading on the left, text on the right, a line between parts.
const Part = ({ title, children }) => (
  <section className="grid gap-4 border-t border-zinc-700 py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-14">
    <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>{title}</h2>
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{children}</div>
  </section>
);

const LinkButton = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[#5f9ea0] py-2.5 pl-5 pr-4 text-base font-medium text-[#8cc4c4] outline-none transition-colors duration-300 hover:bg-[#8cc4c4] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white" style={grotesk}>
    {children}
    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </a>
);

// The journey as a route: across on computers, down on phones.
const Route = () => {
  const still = useReducedMotion();
  const draw = { hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.8, ease: "easeInOut" } } };
  return (
    <motion.figure className="pb-10 md:pb-14" initial={still ? false : "hidden"} whileInView="shown" viewport={{ once: true }}>
      <div className="relative">
        <motion.svg variants={draw} viewBox="0 0 1000 150" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[150px] w-full md:block" aria-hidden="true">
          <Sunset id="route-sunset" across />
          <path d="M20 120 C130 120 160 70 270 70 S410 120 520 120 S660 70 770 70" fill="none" stroke="url(#route-sunset)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </motion.svg>
        <span className="absolute bottom-10 left-[15px] top-8 w-[3px] bg-gradient-to-b from-[#f0a582] to-[#5f9ea0] md:hidden" aria-hidden="true" />
        <ol className="relative space-y-7 md:grid md:grid-cols-4 md:space-y-0">
          {stops.map(({ name, text }, i) => (
            <li key={name} className="flex items-center gap-5 md:block">
              <div className={`shrink-0 md:flex md:h-[150px] md:items-end ${i % 2 ? "md:pb-[80px]" : "md:pb-[30px]"}`}>
                <svg viewBox="0 0 40 56" className="h-11 w-auto fill-white md:h-14" aria-hidden="true"><path d={pinPath.split(" M20 12")[0]} /><circle cx="20" cy="20" r="8" fill="#121414" /></svg>
              </div>
              <div>
                <p className="text-xl font-medium text-white" style={grotesk}>{name}</p>
                <p className="text-sm text-zinc-400 md:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </motion.figure>
  );
};

const lessons = [
  { title: "I thought it was After Effects. It was Canva.", text: "My coworker made this super cool video with a floating laptop opening up, and I was so sure they had learned some fancy software. It was just Canva\u2019s built-in animations! You don\u2019t always need fancy tools to make fancy things." },
  { title: "I thought being good at school meant being good at work.", text: "Not automatically! At school, you get so much praise for a good presentation. At work, sometimes you finish a project and it never launches, but I still learned a lot from doing it." },
  { title: "The other interns had the coolest stories.", text: "They had done everything from bartending to fixing airplanes. It made me want to try different industries too, and I think customer service experience is so valuable! Our manager also made us coffee and had lunch with us, so the office really felt like a big family." },
  { title: "ARGUS certification", text: "After Sydney, I spent 50+ hours on self-study and got certified in ARGUS Enterprise, to better understand the financial side of commercial real estate.", last: true },
];

// A dotted trail wanders from pin to pin, like directions on a map. Every other
// pin sits a little to the right, and the dots appear as you scroll.
const Lessons = () => {
  const still = useReducedMotion();
  const walk = { hidden: { clipPath: "inset(-4px -60px 100% -60px)" }, shown: { clipPath: "inset(-4px -60px -4px -60px)", transition: { duration: 1.4, ease: "easeInOut" } } };
  return (
    <section className="border-t border-zinc-700 py-10 md:py-14">
      <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>What I learned</h2>
      <ol className="mt-10 md:mt-14">
        {lessons.map(({ title, text, last }, i) => (
          <motion.li key={title} initial={still ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.4 }} className={`relative flex gap-6 md:gap-12 ${i % 2 ? "pl-4 md:pl-12" : ""} ${last ? "" : "pb-12 md:pb-14"}`}>
            {!last && (
              <motion.svg variants={walk} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-1 left-4 top-[3.1rem] h-[calc(100%-3.35rem)] w-4 overflow-visible md:left-5 md:top-[3.9rem] md:h-[calc(100%-4.15rem)] md:w-12" aria-hidden="true">
                <path d={i % 2 ? "M100 0 C160 40 -60 55 0 100" : "M0 0 C-60 40 160 55 100 100"} fill="none" stroke="#8cc4c4" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 11" vectorEffect="non-scaling-stroke" />
              </motion.svg>
            )}
            <svg viewBox="0 0 40 56" className={`relative h-11 w-auto shrink-0 md:h-14 ${last ? "fill-[#f0a582]" : "fill-white"}`} aria-hidden="true"><path d={pinPath.split(" M20 12")[0]} /><circle cx="20" cy="20" r="8" fill="#121414" /></svg>
            <div className="max-w-3xl">
              <h3 className={`text-pretty text-xl font-medium leading-snug md:text-2xl md:leading-snug ${last ? "text-[#f0a582]" : "text-white"}`} style={grotesk}>{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export default function TeamLinkProject() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#8cc4c4]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <Title />
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>Digital Marketing Intern</p>
            <p>Property technology startup</p>
            <p className="text-zinc-400">June 2024 - July 2024, Sydney, Australia</p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pb-16">
          <div className="order-last flex flex-col justify-between gap-12 md:order-first">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-4xl lg:leading-snug" style={grotesk}>
              I spent a summer in Sydney mapping out how people use a property platform, and photographing one of its biggest events.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-zinc-400">{label}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-[#8cc4c4] md:text-5xl" style={grotesk}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src="/work/teamlink/frame.jpg" alt="Elaine laughing behind a cardboard Instagram frame in the TeamLink office" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </div>

        <Part title="The task">
          <p>
            TeamLink is a proptech (property technology) startup, and part of the project marketing agency HOME789. In their words,
            they &ldquo;connect developers, agents and clients in real-time, all in one platform.&rdquo;
          </p>
          <p>
            My 5 weeks at TeamLink were a special opportunity to work beyond traditional marketing campaigns, and really see the
            branding strategy behind them.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="https://www.teamlink.com.au/">Visit TeamLink</LinkButton>
            <LinkButton href="https://www.instagram.com/teamlink.au/">See their Instagram</LinkButton>
            <LinkButton href="https://www.linkedin.com/posts/elainezhang2027_teamlink-proptech-marketingintern-activity-7244203186608074752--q-b">My LinkedIn post</LinkButton>
          </div>
        </Part>
        <Part title="Mapping the user experience">
          <p>
            I worked with our UI/UX team to build a process map of the TeamLink platform. We mapped out how everything connects, and I suggested missing links that could make the experience better. I also made customer journey maps for both buyers and developers.
          </p>
          <p>
            When you&rsquo;re new to an industry, it&rsquo;s important to see what&rsquo;s in the process, but it&rsquo;s also super crucial to see what&rsquo;s not there yet, and how we can include it to make things better.
          </p>
        </Part>
        <Route />
        <Part title="Understanding the users">
          <p>
            We were working on moving from Brevo to Klaviyo, so I helped our Data Analytics and AI team clean and segment data for 5,000+ customers based on past purchases, for more targeted email campaigns.
          </p>
          <p>
            I also built email campaigns in Brevo and drafted posts for Xiaohongshu. For a new marketing project, I compared 10 CGI companies by looking at what they offered and emailing them for quotes.
          </p>
        </Part>
        <Part title="Getting people started">
          <p>
            There wasn&rsquo;t one place to find all the access you needed, so I put the platforms and everything I&rsquo;d learned into an onboarding doc for future interns.
          </p>
          <p>
            I also helped a little with the Data and UI/UX teams&rsquo; guides for new users. They used Scribe, which records your clicks and turns them into step-by-step instructions.
          </p>
        </Part>
        <Part title="Behind the camera">
          <p>
            I had the honor of being the photographer for TeamLink&rsquo;s Marquet &amp; Mary Agent Day, with over 250 agents! I also helped with the prep and setup, so I got a close-up view of an event from start to finish.
          </p>
          <p>
            Listening to everyone talk about connection and collaboration that day, I finally understood that a big part of what makes TeamLink special is HOME789&rsquo;s network.
          </p>
          <p>
            I also went to the Proptech Awards and met other companies in the field, which gave me a new appreciation for how
            much work goes into an event.
          </p>
        </Part>
        <div className="grid gap-4 pb-10 sm:grid-cols-2 md:gap-6 md:pb-14">
          <img src="/work/teamlink/awards.jpg" alt="The TeamLink team holding funny speech bubble signs at the 2024 Proptech Awards" loading="lazy" className="aspect-[3/2] w-full rounded-2xl object-cover" />
          <img src="/work/teamlink/team.jpg" alt="The TeamLink team standing together between two TeamLink banners" loading="lazy" className="aspect-[3/2] w-full rounded-2xl object-cover" />
        </div>
        <Part title="From my manager">
          <blockquote className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-3xl lg:leading-snug" style={grotesk}>
            &ldquo;Her ability to handle both creative and technical tasks with ease made her a vital team member.&rdquo;
          </blockquote>
          <p className="text-base">Theo Adricula, Group Marketing Manager</p>
          <div className="pt-2">
            <LinkButton href="https://www.linkedin.com/in/elainezhangly/details/recommendations/">LinkedIn recommendation</LinkButton>
          </div>
        </Part>
        <Lessons />
      </div>
    </main>
  );
}
