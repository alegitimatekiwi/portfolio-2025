import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  INFORMS AT SCU
  Same layout and fonts as the company pages. Blue and green come from the
  chapter's style guide (the blue is lighter here so it reads on dark).
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const numbers = [
  { value: "12", label: "panels, workshops and competitions hosted" },
  { value: "100+", label: "students reached" },
  { value: "10+", label: "people on the team" },
];

// The timeline, one group per term. `photos` is optional: add one to three and
// they turn into a pile. Terms without photos share a row with the next term.
// `href` is optional too and turns the event's name into a link to its post.
const timeline = [
  {
    term: "Spring 2025",
    events: [
      { when: "March", title: "We started the chapter", text: "Put together our first board and applied to become an official INFORMS student chapter." },
      { when: "May", title: "Approved as a student organization" },
    ],
  },
  {
    term: "Fall 2025",
    photos: [
      { src: "/work/informs/github.jpg", alt: "Students following along on their laptops at the GitHub workshop" },
    ],
    events: [
      { when: "September", title: "What is MIS?", href: "https://www.instagram.com/p/DPKgZZikrHh/", text: "An intro to the major with the Information Systems Network." },
      { when: "November", title: "GitHub workshop", href: "https://www.instagram.com/p/DQ8M91KEUB-/", text: "With the Economics Student Association, for people who had never used it before." },
    ],
  },
  {
    term: "Winter 2026",
    photos: [
      { src: "/work/informs/unpacked.jpg", alt: "A full room at the Project Unpacked panel" },
      { src: "/work/informs/pitchathon.jpg", alt: "The pitch competition winners with the judges and organizers" },
    ],
    events: [
      { when: "February", title: "Project Unpacked", href: "https://www.instagram.com/p/DVb0Jy6kibI/", text: "A panel with GetVirtual on product and design, with speakers from Meta and ServiceNow." },
      { when: "March", title: "Pitch competition", href: "https://www.linkedin.com/feed/update/urn:li:activity:7437960156488908801", text: "50+ students on 12 teams, right after Hack for Humanity. With ACM, ACM-W and the Ciocca Center." },
    ],
  },
  {
    term: "Spring 2026",
    photos: [
      { src: "/work/informs/awards.jpg", alt: "Our datathon organizers announcing the grand prize winner" },
      { src: "/work/informs/cooking.jpg", alt: "Students chopping potatoes together at Nourish Night" },
      { src: "/work/informs/intuitive.jpg", alt: "Elaine and the group after the AI in robotic surgery talk" },
    ],
    events: [
      { when: "April", title: "First datathon", href: "https://www.linkedin.com/feed/update/urn:li:activity:7456120286846029824", text: "31 students and two weeks with the Miller Center\u2019s data." },
      { when: "May", title: "Capital IQ workshop", href: "https://www.instagram.com/p/DYPOXMnv3h1/", text: "S&P Global showed us how to research companies, with the Economics Student Association." },
      { when: "May", title: "AI in robotic surgery", href: "https://www.instagram.com/p/DYhrO0JFABY/", text: "A talk by a speaker from Intuitive Surgical, with the SCU Accounting Association." },
      { when: "May", title: "Nourish Night", href: "https://www.instagram.com/p/DYgh6i9lY4H/", text: "We cooked a plant-based dinner with the Forge Garden team and shared it with other students." },
    ],
  },
  {
    term: "Fall 2026",
    photos: [
      { src: "/work/informs/advisor.jpg", alt: "Elaine with the chapter’s faculty advisor at the INFORMS Annual Meeting" },
      { src: "/work/informs/panel-group.jpg", alt: "The Business in Tech panelists and organizers" },
    ],
    events: [
      { when: "October", title: "What is MIS?", href: "https://www.instagram.com/p/DdxHA7MyO6c/", text: "Back with the Information Systems Network for another intro to the major." },
      { when: "October", title: "INFORMS SF Chapter Conference", text: "Our team went to the conference at San José State." },
      { when: "October", title: "What is INFORMS?", href: "https://www.instagram.com/p/DeZutvOGgCx/", text: "Our info session for new members." },
      { when: "November", title: "INFORMS Annual Meeting", href: "https://www.instagram.com/reel/Dfp48gbhUbt/", text: "Four days at the Moscone Center in San Francisco." },
      { when: "November", title: "Business in Tech panel", href: "https://www.instagram.com/p/DgLe-8tEsHA/", text: "With GetVirtual. Panelists from Apple, Google, EY and CrowdStrike shared how they got into tech." },
      { when: "All quarter", title: "Miller Center data project", text: "Our team is working through about 15,000 rows of data." },
      { when: "November", title: "Another Nourish Night", href: "https://www.instagram.com/p/Df_pB4fPsj-/", text: "Back at the Forge Garden for another community dinner." },
    ],
  },
];

// Heading on the left, text on the right, a line between parts.
const Part = ({ title, children }) => (
  <section className="grid gap-4 border-t border-zinc-700 py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-14">
    <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>{title}</h2>
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">{children}</div>
  </section>
);

const LinkButton = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-[#5b97ff] py-2.5 pl-5 pr-4 text-base font-medium text-[#5b97ff] outline-none transition-colors duration-300 hover:bg-[#5b97ff] hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white" style={grotesk}>
    {children}
    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </a>
);

const Photo = ({ src, alt, caption, ratio }) => (
  <figure className="pt-4">
    <img src={src} alt={alt} loading="lazy" className={`${ratio} w-full rounded-2xl object-cover`} />
    <figcaption className="mt-3 text-sm text-zinc-400">{caption}</figcaption>
  </figure>
);

// Where each photo sits in its pile, for piles of one, two and three.
const piles = {
  1: { ratio: "530 / 370", spots: [{ left: "2%", top: "4%", width: "94%", height: "90%", rotate: "-2.5deg" }] },
  2: {
    ratio: "530 / 440",
    spots: [
      { left: "1%", top: "2%", width: "66%", height: "54%", rotate: "-3deg" },
      { left: "30%", top: "46%", width: "68%", height: "52%", rotate: "2deg" },
    ],
  },
  3: {
    ratio: "530 / 500",
    spots: [
      { left: "1%", top: "4%", width: "60%", height: "50%", rotate: "-4deg" },
      { left: "44%", top: "1%", width: "54%", height: "57%", rotate: "3deg" },
      { left: "13%", top: "51%", width: "76%", height: "46%", rotate: "-1.5deg" },
    ],
  },
};

const PhotoPile = ({ photos }) => {
  const { ratio, spots } = piles[photos.length];
  return (
    <div className="relative mx-auto w-full max-w-[33rem]" style={{ aspectRatio: ratio }}>
      {photos.map(({ src, alt }, i) => (
        <img key={src} src={src} alt={alt} loading="lazy" style={{ ...spots[i], objectPosition: "50% 25%" }} className="absolute rounded-2xl object-cover ring-[5px] ring-zinc-950 md:ring-[7px]" />
      ))}
    </div>
  );
};

const Term = ({ term, events }) => (
  <div>
    <h3 className="text-2xl font-medium tracking-tight text-[#8fd100] md:text-3xl" style={grotesk}>{term}</h3>
    <ul className="mt-5 space-y-5">
      {events.map(({ when, title, text, href }) => (
        <li key={title} className="grid gap-x-5 gap-y-0.5 sm:grid-cols-[6rem_1fr]">
          <span className="text-sm leading-7 text-zinc-400">{when}</span>
          <div>
            <h4 className="text-lg font-medium leading-7 text-white" style={grotesk}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="group underline decoration-zinc-600 underline-offset-4 outline-none transition-colors duration-300 hover:text-[#5b97ff] hover:decoration-[#5b97ff] focus-visible:ring-2 focus-visible:ring-white">
                  {title}
                  <ArrowUpRight size={16} className="ml-1 inline text-zinc-400 transition-colors duration-300 group-hover:text-[#5b97ff]" aria-hidden="true" />
                </a>
              ) : title}
            </h4>
            {text && <p className="text-base leading-relaxed text-zinc-300">{text}</p>}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

// Terms without photos join the text of the next term that has some.
const rows = timeline.reduce((list, group) => {
  const last = list[list.length - 1];
  if (last && !last.photos) {
    last.terms.push(group);
    last.photos = group.photos;
  } else list.push({ terms: [group], photos: group.photos });
  return list;
}, []);

const Timeline = () => {
  return (
    <section className="border-t border-zinc-700 py-10 md:py-14">
      <h2 className="text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>Everything we&rsquo;ve done so far</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
        Rather than hosting events only for our members, we collaborate with organizations across campus to reach students
        who might not otherwise get involved.
      </p>
      <div className="mt-10 space-y-14 md:mt-12 md:space-y-16">
        {rows.map(({ terms, photos }, i) => (
          <div key={terms[0].term} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            {photos && <div className={`${terms.length > 1 ? "order-last" : ""} ${i % 2 ? "md:order-none" : "md:order-last"}`}><PhotoPile photos={photos} /></div>}
            <div className="space-y-10">
              {terms.map((group) => <Term key={group.term} {...group} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default function InformsProject() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#5b97ff]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <h1 className="text-7xl font-bold uppercase leading-none tracking-tighter text-[#5b97ff] sm:text-8xl lg:text-9xl" style={oswald}>
            INFORMS<span className="ml-[0.07em] text-white">.</span>
          </h1>
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>Founder &amp; President</p>
            <p>INFORMS at Santa Clara University</p>
            <p className="text-zinc-400">March 2025 - Present</p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-[1fr_1.25fr] md:gap-12 md:pb-16">
          <div className="order-last flex flex-col justify-between gap-12 md:order-first">
            <p className="text-pretty text-2xl font-medium leading-snug tracking-tight text-white lg:text-4xl lg:leading-snug" style={grotesk}>
              I started a club for students who feel like tech isn&rsquo;t for them.
            </p>
            <dl className="grid grid-cols-3 gap-x-5 gap-y-8">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-zinc-400">{label}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-[#8fd100] md:text-5xl" style={grotesk}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src="/work/informs/team.jpg" alt="Elaine with a camera beside the datathon team, in front of the INFORMS opening slide" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>

        <Part title="Why I started it">
          <p>
            In the Possible Tech accelerator and the Career Center&rsquo;s Bay Area immersion, I spent over six weeks talking
            to people in the industry about their roles and career paths. It made me think: what if more students could be
            part of something like this on a regular basis?
          </p>
          <p>
            Unlike accounting or finance, business roles in tech are often broad, and many students feel like they need to be
            an engineer to get in. In reality, a good project needs people from all disciplines!
          </p>
          <p>
            So I founded Santa Clara&rsquo;s chapter of INFORMS, the professional society for analytics and operations research.
            We try to make that first step easier by giving students a place to ask questions, build something together, and
            meet people outside of their majors.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="https://www.scu.edu/business/undergraduates/beyond-the-classroom/student-organizations/scu-informs/">Meet the chapter</LinkButton>
            <LinkButton href="https://www.scu.edu/business/undergraduates/beyond-the-classroom/student-organizations/presidents-council/profiles/zhang.html">Presidents Council profile</LinkButton>
            <LinkButton href="https://www.instagram.com/scu_informs">Instagram</LinkButton>
          </div>
        </Part>

        <Timeline />

        <Part title="Our first datathon">
          <p>
            In spring 2026, we launched Leavey&rsquo;s first undergraduate datathon with the Miller Center. For two weeks,
            31 students worked with real data from its accelerator to find out what makes a good mentor for social entrepreneurs.
          </p>
          <p>
            Students from business, engineering, and arts and sciences joined, and some had never worked with a real dataset
            before. Four Information Systems &amp; Analytics faculty members guided them, graduate students mentored, and professors and professionals judged the final presentations.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="https://millercenterglobal.org/?p=70183">Read the Miller Center story</LinkButton>
            <LinkButton href="https://www.scu.edu/business/undergraduates/news/2025-26/informs-datathon-recap.html">Datathon recap</LinkButton>
          </div>
          <Photo src="/work/informs/organizers.jpg" alt="Elaine with the two datathon organizers at the closing ceremony" caption="With our datathon organizers at the closing ceremony" ratio="aspect-[4/3] object-top" />
        </Part>

        <Part title="From hackathon to pitch">
          <p>
            Hackathon presentations usually cover how an app works, but not who would use it or why it would work as a
            business. So after Hack for Humanity, we co-hosted a pitch competition with ACM, ACM-W and the Ciocca Center.
          </p>
          <p>
            50+ students on 12 teams pitched to 8 judges and speakers from VCs, startups and Fortune 500 companies, and the
            Ciocca Center funded $600 in seed awards.
          </p>
        </Part>

        <Part title="Going to the source">
          <p>
            In November 2026, we went to the INFORMS Annual Meeting in San Francisco, with about 6,000 researchers, students
            and professionals. We even got to see our own faculty advisor present his research!
          </p>
          <p>
            My favorite session was the opening talk by Michael I. Jordan from UC Berkeley. It reminded me that technology is
            also a product of the market, and the harder challenge is finding a balance among people with different goals.
          </p>
          <Photo src="/work/informs/conference.jpg" alt="Elaine and a fellow board member holding up their conference badges on an escalator" caption="With a fellow board member at the Moscone Center" ratio="aspect-[4/3]" />
        </Part>

        <Part title="What&rsquo;s next">
          <p>
            We&rsquo;re planning a Pitchathon this winter and our second datathon with the Miller Center, where we hope to reach 70 students. I&rsquo;d also love for us to host a career fair for non-technical roles in tech, like the ones SCU already has for accounting and finance. I also want to bring
            more freshmen and sophomores onto the team, so INFORMS keeps going after I graduate.
          </p>
        </Part>
      </div>
    </main>
  );
}
