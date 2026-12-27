import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/* =============================================================================
  VENTURES & INVOLVEMENTS
  1. impact numbers  2. featured roles  3. everything else, as a list
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };
const mono = { fontFamily: "'Space Mono', monospace" };

const impact = [
  { value: "1,600+", label: "evaluation records processed" },
  { value: "$20K", label: "yearbook budget managed" },
  { value: "$12K", label: "invoicing error found and fixed" },
  { value: "10", label: "people recruited to lead INFORMS" },
];

// Give a role an `image` to show a photo; without one the card shows `name`.
const featured = [
  {
    org: "Hipocampus Centros de Aprendizaje",
    role: "Operations & Analytics Intern",
    period: "July 2025 - Present",
    result: "Automated the analysis of 1,600+ evaluation records in R and Excel, projected to cut manual processing time by 50%.",
    image: "/work/hipocover.jpg",
    link: "/projects/hipocampus",
    span: "md:col-span-7",
  },
  {
    org: "INFORMS at SCU",
    role: "President & Founder",
    period: "March 2025 - Present",
    result: "Started the university's chapter, took it through national accreditation and recruited its 10-person leadership team.",
    name: "INFORMS",
    span: "md:col-span-5",
  },
  {
    org: "The Redwood, SCU Yearbook",
    role: "Managing Editor & Operations Manager",
    period: "March 2025 - Present",
    result: "Ran a $20,000 budget and the production schedule for a 78-spread book, and resolved a $12,000 invoicing error.",
    name: "The Redwood",
    span: "md:col-span-5",
  },
  {
    org: "GetVirtual, SCU Chapter",
    role: "Project Manager & VP of Internal Relations",
    period: "Feb 2024 - June 2025",
    result: "Led a team of 5 on digital strategy for 3+ biotech and retail clients, doubling their engagement metrics.",
    image: "/work/beatthelock.jpg",
    link: "/projects/realseq",
    span: "md:col-span-7",
  },
];

const stock = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=500&auto=format&fit=crop`;

// Hovering a row shows its image in the panel beside the list. The stock() images are
// placeholders: replace them with your own photos from public/work.
const groups = [
  {
    id: "internships",
    title: "Internships",
    roles: [
      { role: "Digital Marketing Intern", org: "TEAMLINK, Sydney", period: "June 2024 - July 2024", image: "/work/teamlinkcover.jpg", link: "/internships/teamlink", description: "Segmented 5,000+ users in the CRM and helped streamline onboarding." },
      { role: "E-Commerce Department Intern", org: "Crocs Asia, Shanghai", period: "July 2023 - Aug 2023", image: "/work/crocscover.jpg", link: "/internships/crocs", description: "Managed 50+ weekly purchase orders in SAP and wrote the onboarding guide." },
    ],
  },
  {
    id: "campus-jobs",
    title: "On-campus jobs",
    roles: [
      { role: "Lead TA (BUSN70)", org: "Santa Clara University", period: "March 2025 - Present", image: stock("1544716278-ca5e3f4abd8c") },
      { role: "Undergraduate Ambassador", org: "SCU Undergraduate Admissions", period: "April 2024 - Present", image: stock("1523240795612-9a054b0db644") },
      { role: "International Intern", org: "SCU Undergraduate Admissions", period: "Jan 2025 - Present", image: stock("1521791136064-7986c2920216") },
      { role: "Photographer", org: "The Santa Clara Newspaper", period: "Sept 2025 - Present", image: stock("1516035069371-29a1b244cc32") },
    ],
  },
  {
    id: "clubs",
    title: "Clubs & programs",
    roles: [
      { role: "Director of Marketing", org: "Information Systems Network", period: "Feb 2025 - Present", image: stock("1611162617213-7d7a39e9b1d7") },
      { role: "2027 Cohort Member", org: "ACE Leadership Program", period: "Aug 2023 - Present", image: stock("1521737604893-d14cc237f11d") },
      { role: "Member", org: "Civil Society Institute", period: "Sept 2024 - Present", image: stock("1542744173-8e7e53415bb0") },
      { role: "Participant", org: "Japanese Conversation Table", period: "March 2023 - Present", image: stock("1529156069898-49953e39b3ac") },
      { role: "Fellow", org: "Possible Tech Accelerator", period: "Jan 2025 - Mar 2025", image: stock("1516321318423-f06f85e504b3") },
    ],
  },
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" },
};

function FeaturedCard({ item }) {
  const { org, role, period, result, image, name, link, span } = item;
  const body = (
    <>
      <div className="relative h-52 flex-none overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 md:h-72">
        {image ? (
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        ) : (
          <div className="flex h-full items-end p-6">
            <span className="text-5xl font-bold uppercase leading-none tracking-tighter text-lime-400 md:text-6xl" style={{ fontFamily: "'Oswald', sans-serif" }}>
              {name}
            </span>
          </div>
        )}
        {link && (
          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f2ea] text-zinc-950 transition-all duration-300 group-hover:-rotate-45 group-hover:bg-lime-400">
            <ArrowRight size={16} />
          </span>
        )}
      </div>
      <p className="mt-4 text-xs text-zinc-400" style={mono}>{period}</p>
      <h4 className="mt-1 text-xl font-medium leading-tight tracking-tight text-white md:text-2xl" style={grotesk}>{role}</h4>
      <p className="mt-1 text-sm font-medium text-lime-400" style={grotesk}>{org}</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">{result}</p>
    </>
  );
  return (
    <motion.div {...reveal} className={`col-span-12 ${span}`}>
      {link ? (
        <Link to={link} className="group flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950">
          {body}
        </Link>
      ) : (
        <div className="flex h-full flex-col">{body}</div>
      )}
    </motion.div>
  );
}

function RoleRow({ item, isActive, onActivate }) {
  const { role, org, period, link, description } = item;
  const Row = link ? Link : "div";
  return (
    <li className="border-b border-white/10">
      <Row
        {...(link ? { to: link } : {})}
        onPointerEnter={() => onActivate(item)}
        onFocus={() => onActivate(item)}
        className={`-mx-3 grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 rounded-xl px-3 py-4 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime-400 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_9.75rem_1rem] ${isActive ? "lg:bg-white/[0.06]" : ""}`}
      >
        <span className={`text-base font-medium text-white transition-colors duration-200 xl:text-lg ${isActive ? "lg:text-lime-400" : ""}`} style={grotesk}>{role}</span>
        <span className="col-start-1 text-sm text-zinc-300 md:col-start-auto">{org}</span>
        <span className="col-start-1 text-xs text-zinc-400 md:col-start-auto md:text-right" style={mono}>{period}</span>
        <span className="col-start-2 row-start-1 self-center text-lime-400 md:col-start-auto md:row-start-auto">
          {link && <ArrowRight size={16} />}
        </span>
        {description && <span className="col-span-2 text-sm leading-relaxed text-zinc-400 md:col-span-4 lg:sr-only">{description}</span>}
      </Row>
    </li>
  );
}

const allRoles = groups.flatMap((group) => group.roles);

/* The photo has its own place beside the list and fades between roles, so it
   never covers text. Below lg there is no room (or hover), so rows stand alone. */
function PhotoPanel({ active }) {
  return (
    <div aria-hidden="true" className="hidden lg:block">
      <div className="sticky top-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
          {allRoles.map((item) => (
            <img
              key={item.role + item.org}
              src={item.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out ${item === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          ))}
        </div>
        <p className="mt-4 text-lg font-medium leading-snug text-white" style={grotesk}>{active.role}</p>
        <p className="mt-1 text-sm leading-relaxed text-zinc-400">{active.description ?? active.org}</p>
      </div>
    </div>
  );
}

/* Group name on the left, its roles on the right, a line between groups. */
function RoleList() {
  const [active, setActive] = useState(allRoles[0]);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
      <div className="space-y-14 md:space-y-16">
        {groups.map((group) => (
          <motion.div key={group.id} id={group.id} {...reveal} className="scroll-mt-28 border-t border-zinc-600 pt-6 xl:grid xl:grid-cols-[160px_minmax(0,1fr)] xl:gap-8">
            <h4 className="mb-2 text-xl font-medium leading-tight tracking-tight text-white md:text-2xl xl:pt-3" style={grotesk}>
              {group.title}
            </h4>
            <ul className="[&>li:last-child]:border-0">
              {group.roles.map((item) => (
                <RoleRow key={item.role + item.org} item={item} isActive={item === active} onActivate={setActive} />
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <PhotoPanel active={active} />
    </div>
  );
}

const PartHeading = ({ children }) => (
  <h4 className="mb-8 text-2xl font-medium tracking-tight text-white md:mb-10 md:text-4xl" style={grotesk}>
    {children}<span className="text-lime-400">.</span>
  </h4>
);

export default function Experience() {
  return (
    <div>
      <motion.dl {...reveal} className="mb-16 md:mb-20 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-white/10 py-8 md:grid-cols-4">
        {impact.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-xs leading-snug text-zinc-400 md:text-sm">{label}</dt>
            <dd className="text-4xl font-medium tracking-tight text-lime-400 md:text-5xl" style={grotesk}>{value}</dd>
          </div>
        ))}
      </motion.dl>

      <div id="featured-roles" className="scroll-mt-28">
        <PartHeading>Featured roles</PartHeading>
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        {featured.map((item) => (
          <FeaturedCard key={item.org} item={item} />
        ))}
        </div>
      </div>

      <div className="mt-24 md:mt-36">
        <PartHeading>More experience</PartHeading>
        <RoleList />
      </div>
    </div>
  );
}
