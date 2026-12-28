import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  CROCS ASIA INTERNSHIP
  Same layout and fonts as the other company pages, with Crocs green as
  the accent. No Crocs logo is used. Facts come from Elaine's resumes and LinkedIn.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const numbers = [
  { value: "50+", label: "purchase orders processed" },
  { value: "2", label: "months in Shanghai" },
];

const steps = [
  { name: "Order placed", text: "a team needs something" },
  { name: "Goods arrive", text: "I record them" },
  { name: "Invoice comes in", text: "I record that too" },
  { name: "Approved", text: "on time!", last: true },
];

// Heading on the left, text on the right, a line between parts.
const Part = ({ title, children }) => (
  <section className="grid gap-4 border-t border-zinc-700 py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-14">
    <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>{title}</h2>
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{children}</div>
  </section>
);

const LinkButton = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[#2fbf71] py-2.5 pl-5 pr-4 text-base font-medium text-[#2fbf71] outline-none transition-colors duration-300 hover:bg-[#2fbf71] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white" style={grotesk}>
    {children}
    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </a>
);

// How a purchase order gets approved, ending with a stamp like the company chop.
const Steps = () => {
  const still = useReducedMotion();
  const stamp = { hidden: { scale: 1.35, rotate: -4 }, shown: { scale: 1, rotate: -4, transition: { type: "spring", stiffness: 380, damping: 20, delay: 0.5 } } };
  return (
    <motion.ol className="grid gap-7 pb-12 md:grid-cols-4 md:gap-8 md:pb-16" initial={still ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.6 }}>
      {steps.map(({ name, text, last }, i) => (
        <li key={name} className="flex items-baseline gap-5 md:block">
          <span className="w-5 shrink-0 text-base font-medium text-[#2fbf71]" style={grotesk} aria-hidden="true">{i + 1}</span>
          <div className="md:mt-2">
            {last ? (
              <motion.p variants={stamp} className="-ml-1 inline-block rounded-md border-[3px] border-[#2fbf71] px-3 py-1 text-xl font-bold uppercase leading-tight tracking-tight text-[#2fbf71] md:-mt-1.5" style={oswald}>{name}</motion.p>
            ) : (
              <p className="text-xl font-medium text-white" style={grotesk}>{name}</p>
            )}
            <p className={`text-sm text-zinc-400 md:text-base ${last ? "mt-1.5" : ""}`}>{text}</p>
          </div>
        </li>
      ))}
    </motion.ol>
  );
};

export default function CrocsProject() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#2fbf71]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <h1 className="text-7xl font-bold uppercase leading-none tracking-tighter text-[#2fbf71] sm:text-8xl lg:text-9xl" style={oswald}>
            Crocs<span className="ml-[0.07em] text-white">.</span>
          </h1>
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>E-Commerce Department Intern</p>
            <p>Crocs Asia</p>
            <p className="text-zinc-400">July 2023 - Aug 2023, Shanghai, China</p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[1.25fr_1fr] md:gap-12 md:pb-16">
          <div className="order-last flex flex-col justify-between gap-12 md:order-first">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-4xl lg:leading-snug" style={grotesk}>
              I went from running my own little online T-shirt store to seeing how a global brand sells online in China.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-zinc-400">{label}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-[#2fbf71] md:text-5xl" style={grotesk}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src="/work/crocs/clogs.jpg" alt="Eight Crocs clogs in a circle, decorated with charms" className="aspect-square w-full rounded-2xl object-cover" />
        </div>

        <Part title="The task">
          <p>
            The summer before college, I joined the e-commerce (EC) department in Shanghai, which sells Crocs on Tmall and
            Taobao, two of the biggest online shopping sites in China.
          </p>
          <p>
            In high school, I ran a small online store selling T-shirts with my own comics on them, so I did everything
            myself. At Crocs, I got to see how much goes on behind one listing: purchase orders, contracts, vendors, photo
            shoots and livestreams.
          </p>
          <div className="pt-2">
            <LinkButton href="https://www.crocs.com/">Visit Crocs</LinkButton>
          </div>
        </Part>
        <Part title="Following the orders">
          <p>
            When the marketing team needed something, it started with a purchase order (PO). I worked on 50+ of them in SAP,
            recording the goods receipt (we got what we ordered) and the invoice receipt (the bill came in), so they could get
            approved on time.
          </p>
          <p>
            When something was missing, I contacted the vendors for event dates and payment receipts. I also organized the
            monthly PO reports, and followed up when an order was falling behind.
          </p>
        </Part>
        <Steps />
        <Part title="Contracts, photo shoots and livestreams">
          <p>
            I checked contracts and stamped them with the company chop, which is the official seal that companies in China use
            to sign things!
          </p>
          <p>
            I also got to help on the marketing side, with a model shoot for Crocs&rsquo; ads on Tmall and collecting data for
            their Taobao livestreams, where hosts sell products live on video.
          </p>
          <figure className="pt-4">
            <img src="/work/crocs/interns.jpg" alt="Elaine and three other interns smiling at their desk" loading="lazy" className="aspect-[16/9] w-full rounded-2xl object-cover" />
            <figcaption className="mt-3 text-sm text-zinc-400">With the other interns at the Shanghai office</figcaption>
          </figure>
        </Part>
        <Part title="Passing it on">
          <p>
            Before I left, I wrote an SAP onboarding guide with training videos, so the next person had something to start
            from.
          </p>
          <p>
            I&rsquo;ve kept doing this ever since! I put together an onboarding doc at TeamLink, and made training documents and
            demo videos for 20 new TAs at Santa Clara.
          </p>
        </Part>
      </div>
    </main>
  );
}
