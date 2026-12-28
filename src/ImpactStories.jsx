import { Fragment, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";

/* =============================================================================
  IMPACT NUMBERS
  Each number is a button. Its story opens under that row, one at a time.
  A story has a `title`, `text` paragraphs, and optionally a `list` and a `link`.
  How the totals add up: 17 yearbook + 10 INFORMS + 5 newspaper people;
  40 tours + 30 panels.
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const impact = [
  {
    value: "5",
    label: "data projects, from sales dashboards to crime research",
    title: "Different questions, same habit: check the data first",
    text: ["Sales, education, startups, public safety and wages. In each one, I start with where the numbers come from."],
    list: [
      { name: "Everpure", text: "Sales engineering dashboards from Salesforce and ServiceNow data.", to: "/internships/everpure" },
      { name: "Hipocampus", text: "Child development results matched with 7 years of attendance records.", to: "/projects/hipocampus" },
      { name: "Miller Center", text: "What drives admission to a social enterprise accelerator, in Python." },
      { name: "Urban Issues Research Lab", text: "Sports events and crime across 7 California cities.", to: "/projects/econometrics" },
      { name: "Minimum wage study", text: "10 years of labor data across 50 states.", to: "/projects/econometrics" },
    ],
  },
  {
    value: "4+",
    label: "dashboards used in VP-level reviews",
    title: "One view of how a sales engineering team is doing",
    text: [
      "At Everpure, the numbers my manager needed lived in different systems and didn't always agree. I interviewed the people behind them, worked out which definitions to trust, and turned my manager's vision into four main dashboards over 120+ rounds of feedback.",
      "My favorite part was talking to different engineers and seeing how each of them works. The ASEs I talked to were across different regions and stages of life, so hearing their different approaches, and the different challenges they run into, was really refreshing and fascinating to me.",
      "The dashboards are internal, so I can't show them here, but I'm happy to talk through how I built them.",
    ],
    list: [
      { name: "Leadership metrics", text: "The measures my manager wanted in one place, including bookings and pipeline." },
      { name: "Associate Systems Engineers", text: "How the ASE team was doing." },
      { name: "SE utilization", text: "How systems engineers' time was being used." },
      { name: "Fusion enablement", text: "Enablement for Fusion, one of the company's functions." },
    ],
    link: { to: "/internships/everpure", label: "See the Everpure page" },
  },
  {
    value: "$27K",
    label: "yearbook budget managed",
    title: "Keeping a 78-spread book on time and on budget",
    text: [
      "As Managing Editor of The Redwood, I look after the budget, the printer's timeline and a staff of 17 across editorial, design, photo and marketing.",
      "I started as Photo Director, so I knew where work got stuck. I moved the team from 20+ group chats to Slack, set up an approval process for spending, and proposed a live tracker so photo, copy and design could see the same page.",
    ],
  },
  {
    value: "30+",
    label: "people led across three student teams",
    title: "Three teams that need different things from me",
    text: [],
    list: [
      { name: "The Redwood, 17 staff", text: "Editors, designers, photographers and marketers working toward one print deadline." },
      { name: "INFORMS, 10+ people", text: "A chapter I founded so business students could find their way into tech. We ran a datathon and a pitch competition with engineering.", to: "/campus/informs" },
      { name: "The Santa Clara, 5 photographers", text: "Three staff and two freelancers covering News, Scene and Sports, often within 24 hours." },
    ],
  },
  {
    value: "70+",
    label: "campus tours and panels led",
    title: "My favorite tour had two people on it",
    text: [
      "It was winter quarter and I was the only guide, with one dad and his daughter. It was dry when we left, then it started to rain. I had one umbrella, so I shared it with the daughter while her dad walked in the rain.",
      "By then it wasn't a formal tour anymore. We just talked, about how they were thinking about college and what my time here has been like. It's still one of my favorites because it was so personal.",
      "I've now led 40+ tours and 30+ panels, and sometimes a family sends a card saying I'm the reason they chose Santa Clara. I'm only a student, so it means a lot that I can make that kind of difference.",
    ],
  },
  {
    value: "3,660+",
    label: "WeChat views in the first month",
    title: "It started in my job interview",
    text: [
      "When I interviewed to be a student ambassador, they asked why I wanted the job. I said that when I applied to Santa Clara, all I had was the website. What really makes this place, I only learned by talking to people and being at the events. International applicants miss all of that, because they can't enter the country until about a month before classes start.",
      "So I asked if I could give tours another way, through videos or articles. They didn't do that yet, but they were open to exploring it. Later I was connected with the international admission counselor, who turned out to have read my own application. Together with another counselor, we got the role established.",
      "It began in January 2025 at two hours a week and grew into SCU's WeChat channel for Chinese families. I'm still very proud of it, because it's something I advocated for and people really do use it.",
    ],
    link: { to: "/projects/scu-content", label: "See the content project" },
  },
];

const linkStyle = "rounded text-white underline decoration-zinc-600 underline-offset-4 outline-none transition-colors hover:text-lime-400 focus-visible:ring-2 focus-visible:ring-lime-400";

// Last position in the row that holds item `i`, so the story lands under that row.
const rowEnd = (i, columns) => (Math.floor(i / columns) + 1) * columns * 2 - 1;

function Story({ item, index }) {
  const { title, text, list, link } = item;
  return (
    <motion.div
      id={`story-${index}`}
      role="region"
      aria-label={title}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{ "--two": rowEnd(index, 2), "--three": rowEnd(index, 3) }}
      className="order-[var(--two)] col-span-full rounded-2xl bg-zinc-900 p-6 md:order-[var(--three)] md:p-8"
    >
      <h4 className="text-xl font-medium leading-tight tracking-tight text-white md:text-2xl" style={grotesk}>{title}</h4>
      {text.map((paragraph) => (
        <p key={paragraph} className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 md:text-base md:leading-relaxed">{paragraph}</p>
      ))}
      {list && (
        <ul className="mt-5 grid gap-x-10 gap-y-4 min-[560px]:grid-cols-2">
          {list.map(({ name, text: detail, to }) => (
            <li key={name} className="text-sm leading-relaxed text-zinc-400">
              <p className="font-medium text-white" style={grotesk}>{to ? <Link to={to} className={linkStyle}>{name}</Link> : name}</p>
              <p className="mt-0.5">{detail}</p>
            </li>
          ))}
        </ul>
      )}
      {link && (
        <Link to={link.to} className={`${linkStyle} mt-5 inline-flex items-center gap-2 text-sm font-medium`}>
          {link.label} <ArrowRight size={14} />
        </Link>
      )}
    </motion.div>
  );
}

export default function ImpactStories() {
  const [open, setOpen] = useState(null);
  return (
    <div className="mb-16 border-y border-white/10 py-8 md:mb-20">
      <p className="mb-6 text-sm text-zinc-400">Select a number for the story behind it.</p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 md:gap-y-10">
        {impact.map((item, i) => {
          const isOpen = open === i;
          return (
            <Fragment key={item.value}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? `story-${i}` : undefined}
                onClick={() => setOpen(isOpen ? null : i)}
                style={{ order: i * 2 }}
                className="group flex flex-col items-start self-start rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-8 focus-visible:ring-offset-zinc-950"
              >
                <span className="flex items-center gap-3 text-4xl font-medium tracking-tight text-lime-400 md:text-5xl" style={grotesk}>
                  {item.value}
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-200 ${isOpen ? "rotate-45 border-lime-400 bg-lime-400 text-zinc-950" : "border-zinc-600 text-zinc-300 group-hover:border-lime-400 group-hover:text-lime-400"}`}>
                    <Plus size={14} aria-hidden="true" />
                  </span>
                </span>
                <span className={`mt-2 text-xs leading-snug transition-colors md:text-sm ${isOpen ? "text-white" : "text-zinc-400 group-hover:text-white"}`}>{item.label}</span>
              </button>
              {isOpen && <Story item={item} index={i} />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
