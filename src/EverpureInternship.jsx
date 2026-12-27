import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  EVERPURE INTERNSHIP
  Same charcoal and fonts as the home page, with Everpure's orange as the accent.
  The wording is Elaine's, from the LinkedIn recap and resume. The dashboards are
  internal: never add screenshots, figures from them, or coworkers' names here. The
  one exception is the public LinkedIn recommendation, which Elaine chose to quote.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const numbers = [
  { value: "4+", label: "dashboards" },
  { value: "10+", label: "views" },
  { value: "15+", label: "metrics" },
  { value: "120+", label: "rounds of revisions" },
];

const dashboards = [
  { name: "Leadership metrics", text: "The measures my manager wanted in one place." },
  { name: "Associate Systems Engineers", text: "How the ASE team was doing." },
  { name: "SE utilization", text: "How systems engineers' time was being used." },
  { name: "Fusion enablement", text: "Enablement for Fusion, one of the company's functions." },
];

// Heading on the left, text on the right, a line between parts.
const Part = ({ title, children }) => (
  <section className="grid gap-4 border-t border-zinc-700 py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-14">
    <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>{title}</h2>
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{children}</div>
  </section>
);

const Photo = ({ src, alt, caption, className = "", imgClass = "" }) => (
  <figure className={`flex flex-col ${className}`}>
    <img src={src} alt={alt} loading="lazy" className={`w-full ${imgClass}`} />
    <figcaption className="mt-2 text-sm text-zinc-400">{caption}</figcaption>
  </figure>
);

export default function EverpureInternship() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#ff8a1f]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <h1 className="text-6xl font-bold uppercase leading-none tracking-tighter text-[#ff8a1f] sm:text-7xl lg:text-9xl" style={oswald}>
            Everpure<span className="ml-[0.07em] text-white">.</span>
          </h1>
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>Business Intelligence &amp; Analytics Intern</p>
            <p>Systems Engineering Excellence Center</p>
            <p className="text-zinc-400">June 2026 - Sept 2026, Santa Clara, CA</p>
          </div>
        </header>

        <img src="/work/everpure/boardroom.jpg" alt="Elaine at a conference table in front of a large Everpure screen" className="h-[20rem] w-full rounded-2xl object-cover object-[58%_0%] sm:aspect-[2000/1072] sm:h-auto lg:aspect-[2/1]" />

        <p className="max-w-4xl text-pretty pt-12 text-2xl font-medium leading-snug tracking-tight text-white md:pt-16 md:text-3xl md:leading-snug" style={grotesk}>
          I spent 12 weeks with the Systems Engineering Excellence Center, creating unified visualizations of our
          team&rsquo;s performance against rapidly evolving metrics.
        </p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-4 md:py-16">
          {numbers.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm text-zinc-400">{label}</dt>
              <dd className="text-4xl font-medium tracking-tight text-[#ff8a1f] md:text-5xl" style={grotesk}>{value}</dd>
            </div>
          ))}
        </dl>

        <Part title="The task">
          <p>
            My manager leads a global team of associate systems engineers (ASEs). It&rsquo;s about a year old, so it&rsquo;s
            kind of like a startup within a company! She wanted a way to showcase the team&rsquo;s impact, from high-level
            trends down to actionable detail within a few clicks.
          </p>
        </Part>
        <Part title="Talking to the team">
          <p>
            I reached out to our tech leads and asked if I could shadow or talk to different ASEs. I ended up interviewing 5+
            ASEs, 3 regional managers and 3 other data departments, to really understand what they do and how the data gets
            tracked.
          </p>
          <p>
            My favorite part was talking to different engineers and seeing how each of them works. The ASEs I talked to were
            across different regions and stages of life, so hearing their different approaches, and the different challenges
            they run into, was really refreshing and fascinating to me.
          </p>
        </Part>
        <Part title="Building it">
          <p>
            I explored Tableau, Streamlit and Replit, and built the dashboards in HTML with Claude, using Salesforce and
            ServiceNow data.
          </p>
          <p>
            While I was exploring the different platforms, I also talked to IT and people on other teams about how they were
            using tools like Streamlit and Replit.
          </p>
          <p>
            I find Claude to be a really good way to prototype visualizations, because of its ability to do really fast
            iterations and demos. We could experiment with what fits in the bigger picture and what would work best. A lot of
            times, we only know if something works when we see it.
          </p>
          <p>
            For example, some very old requests were dragging up one of our averages, so I suggested using the median instead.
          </p>
        </Part>

        {/* The four dashboards run across the page, so Building it stays short */}
        <div className="pb-10 md:pb-14">
          <p className="text-base text-zinc-300 md:text-lg">There were 4 main dashboards:</p>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {dashboards.map(({ name, text }) => (
              <div key={name}>
                <dt className="font-medium text-[#ff8a1f]" style={grotesk}>{name}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-400 md:text-base">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-zinc-400">
            The dashboards are internal, so I can&rsquo;t show them here, but I&rsquo;m happy to talk through how I built them.
          </p>
        </div>

        <section className="grid items-center gap-8 border-t border-zinc-700 py-10 md:py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <Photo src="/work/everpure/call.jpg" alt="Elaine and ten teammates on the video call for the final presentation" caption="My final presentation" className="order-last lg:order-first" imgClass="rounded-xl" />
          <div>
            <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>The handoff</h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">
              The dashboards supported our team&rsquo;s Q2 and first-half reporting to the VP level, and my manager demoed them at
              our all-hands. I wrote a handoff guide at the end, and the team still uses them.
            </p>
          </div>
        </section>

        <Part title="From my mentor">
          <blockquote className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-3xl lg:leading-snug" style={grotesk}>
            &ldquo;Anyone who adds Elaine to their team is getting a rockstar, someone who is detail-oriented, willing to go above
            and beyond, and adds excitement to the day of anyone who crosses her path.&rdquo;
          </blockquote>
          <p className="text-base">Christopher Jordan, Sales Operations Analyst</p>
          <div className="pt-2">
            <a href="https://www.linkedin.com/in/elainezhangly/details/recommendations/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[#ff8a1f] py-2.5 pl-5 pr-4 text-base font-medium text-[#ff8a1f] outline-none transition-colors duration-300 hover:bg-[#ff8a1f] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white" style={grotesk}>
              LinkedIn recommendation
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Part>
        <Part title="What I learned">
          <p>
            Coming in, I thought most of the work would be in Tableau and SQL, but I realized so much about data is about
            understanding the business and the people behind it. A good dashboard also carries the metric discussions, the
            trial and error, and the trust gained along the way.
          </p>
          <p>
            I used to feel like I needed really good questions before reaching out to people. Now I would just schedule the
            one-on-one and check in sooner.
          </p>
        </Part>
        <Part title="Beyond the project">
          <p>
            I just loved exploring all the opportunities! I went to the company all-hands, listened to Accelerate (their
            conference), went to an intern coffee chat with our co-founder, and spent AI Innovation Week hearing about a ton
            of AI use cases in person.
          </p>
          <p>What I enjoyed most was how supportive everyone was. Overall, I had a really spectacular time.</p>
        </Part>
        <div className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
          <Photo src="/work/everpure/recruiter.jpg" alt="Elaine and an Everpure recruiter smiling through a large Everpure logo sculpture" caption="Me and my recruiter" className="h-full" imgClass="aspect-[3/2] min-h-0 flex-1 rounded-2xl object-cover" />
          <div className="grid content-between gap-4">
            <Photo src="/work/everpure/sign.jpg" alt="Elaine, three computer science interns and three office neighbors beside the Everpure sign" caption="With the CS interns and my office neighbors" imgClass="aspect-[5/3] rounded-2xl object-cover" />
            <Photo src="/work/everpure/group.jpg" alt="About half of the Everpure interns at Topgolf" caption="Topgolf with some of the other interns" imgClass="aspect-[1600/704] rounded-2xl object-cover" />
          </div>
        </div>
      </div>
    </main>
  );
}
