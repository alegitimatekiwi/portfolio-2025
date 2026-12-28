import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ImpactStories from "./ImpactStories";

/* =============================================================================
  EXPERIENCE & LEADERSHIP
  1. impact numbers (ImpactStories.jsx)  2. internships  3. on-campus involvements
  Smaller groups are in Memberships.jsx.
  Facts and dates follow the resume.
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };
const mono = { fontFamily: "'Space Mono', monospace" };

// Give an internship an `image` to show a photo; without one the card shows `name`.
const internships = [
  {
    org: "Everpure (formerly Pure Storage)",
    role: "Business Intelligence & Analytics Intern",
    period: "June 2026 - Sept 2026",
    location: "Santa Clara, CA",
    result: "Built 4+ interactive dashboards unifying Salesforce and ServiceNow data, used in VP-level Q2 and first-half reviews and refined over 120+ rounds of feedback.",
    name: "Everpure",
    image: "/work/everpurecover.jpg",
    alt: "Elaine at a conference table in front of a large Everpure screen",
    position: "object-top",
    link: "/internships/everpure",
    hover: "group-hover:bg-[#ff8a1f]",
    span: "md:col-span-7",
  },
  {
    org: "Hipocampus, with the Miller Center",
    role: "Analytics & Operations Intern",
    period: "July 2025 - Sept 2025",
    location: "Santa Clara, CA",
    result: "Cleaned and merged 1,610 evaluation records with 7 years of attendance data, and built an intake prototype projected to cut manual time by 50%.",
    image: "/work/hipocover.jpg",
    link: "/projects/hipocampus",
    hover: "group-hover:bg-[#b4b1d6]",
    span: "md:col-span-5",
  },
  {
    org: "TeamLink",
    role: "Digital Marketing Intern",
    period: "June 2024 - July 2024",
    location: "Sydney, Australia",
    result: "Segmented 5,000+ users in the CRM and helped streamline onboarding.",
    image: "/work/teamlink/awards.jpg",
    alt: "Elaine and the TeamLink team holding funny signs at the 2024 Proptech Awards",
    position: "object-[50%_75%]",
    link: "/internships/teamlink",
    hover: "group-hover:bg-[#8cc4c4]",
    span: "md:col-span-6",
  },
  {
    org: "Crocs Asia",
    role: "E-Commerce Department Intern",
    period: "July 2023 - Aug 2023",
    location: "Shanghai, China",
    result: "Processed 50+ purchase orders in SAP and wrote the team's onboarding guide.",
    image: "/work/crocs/clogs.jpg",
    link: "/internships/crocs",
    hover: "group-hover:bg-[#2fbf71]",
    span: "md:col-span-6",
  },
];

// Each role is one line. Hovering it shows its photo and description beside the
// list; without room or hover (phones, tablets) the description sits under the
// role instead. A role without an `image` shows its `name` in large letters.
// `link` opens a page on this site, `links` are small links to other sites.
const groups = [
  {
    id: "admissions",
    title: "Admissions & outreach",
    roles: [
      { role: "International Specialist Intern", org: "SCU Undergraduate Admission", period: "Jan 2025 - Present", image: "/work/ambassador.jpg", link: "/projects/scu-content", description: "Pitched and created this role, then launched SCU's WeChat channel for Chinese families." },
      { role: "Student Ambassador", org: "SCU Undergraduate Admission", period: "April 2024 - Present", image: "/work/ambassador.jpg", description: "Selected as 1 of 30 from 200+ applicants. Leads 40+ tours and 30+ panels for up to 75 people." },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    roles: [
      { role: "Founder & President", org: "INFORMS at SCU", period: "March 2025 - Present", image: "/work/informs/organizers.jpg", link: "/campus/informs", description: "Leads a team of 10+. Launched an undergraduate datathon and an engineering pitch competition." },
    ],
  },
  {
    id: "media",
    title: "Media & publications",
    roles: [
      { role: "Managing Editor & Operations Manager", org: "The Redwood yearbook", period: "June 2024 - Present", image: "/work/campus/redwood.jpg", links: [{ label: "Website", href: "https://www.scuredwood.com/" }, { label: "Instagram", href: "https://www.instagram.com/scuredwood/" }], description: "Leads 17 staff and a $27,000 budget on a 78-spread book." },
      { role: "Photo Editor", org: "The Santa Clara newspaper", period: "June 2025 - Present", image: "/work/campus/graduation.jpg", links: [{ label: "My photo stories", href: "https://thesantaclara.org/author/elaine-zhang/" }, { label: "Some Goodbyes Take 50 Days", href: "https://thesantaclara.org/some-goodbyes-take-50-days/" }], description: "Leads News, Scene and Sports coverage with 3 photographers and 2 freelancers on 24-hour turnarounds." },
      // Add a `link` to the photos here when they are ready.
      { role: "Photographer", org: "SCU Presents", period: "Feb 2026 - Present", image: "/work/campus/stage.jpg", description: "Photographs theatre, dance and music performances for the university's performing arts center." },
    ],
  },
  {
    id: "mentoring",
    title: "Teaching & advising",
    roles: [
      { role: "Lead Teaching Assistant", org: "BUSN 70, Leavey School", period: "Sept 2024 - Present", name: "BUSN 70", description: "Trained 20+ TAs and rebuilt onboarding for a required course of 500+ students." },
      { role: "Peer Career Consultant", org: "Leavey School of Business", period: "Sept 2026 - Present", name: "Leavey", description: "Meets one-on-one with business students about career paths, industries and professional skills." },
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
  const { org, role, period, location, result, image, alt = "", position = "", hover = "group-hover:bg-lime-400", name, link, span } = item;
  const body = (
    <>
      <div className="relative h-56 flex-none overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 sm:h-80 md:h-64 lg:h-[22rem]">
        {image ? (
          <img src={image} alt={alt} loading="lazy" className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${position}`} />
        ) : (
          <div className="flex h-full items-end p-6">
            <span className="text-5xl font-bold uppercase leading-none tracking-tighter text-lime-400 md:text-6xl" style={{ fontFamily: "'Oswald', sans-serif" }}>
              {name}
            </span>
          </div>
        )}
        {link && (
          <span className={`absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f2ea] text-zinc-950 transition-all duration-300 group-hover:-rotate-45 ${hover}`}>
            <ArrowRight size={16} />
          </span>
        )}
      </div>
      <p className="mt-4 flex flex-wrap justify-between gap-x-4 text-xs text-zinc-400" style={mono}><span>{period}</span><span>{location}</span></p>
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

function RoleRow({ item, onActivate }) {
  const { role, org, period, link, links, description } = item;
  const Row = link ? Link : "div";
  return (
    <li className="border-b border-white/10">
      <Row
        {...(link ? { to: link } : {})}
        onPointerEnter={() => onActivate(item)}
        onFocus={() => onActivate(item)}
        className="group -mx-3 grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 rounded-xl px-3 py-4 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime-400 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_9.75rem_1rem] lg:hover:bg-white/[0.06]"
      >
        <span className="text-base font-medium text-white transition-colors duration-200 lg:group-hover:text-lime-400" style={grotesk}>{role}</span>
        <span className="col-start-1 text-sm text-zinc-300 md:col-start-auto">{org}</span>
        <span className="col-start-1 text-xs text-zinc-400 md:col-start-auto md:text-right" style={mono}>{period}</span>
        <span className="col-start-2 row-start-1 self-center text-lime-400 md:col-start-auto md:row-start-auto">
          {link && <ArrowRight size={16} />}
        </span>
        <span className="col-span-2 text-sm leading-relaxed text-zinc-400 md:col-span-4 lg:[@media(hover:hover)]:sr-only">{description}</span>
        {links && (
          <span className="col-span-2 flex flex-wrap gap-x-5 gap-y-1 pt-1 md:col-span-4">
            {links.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded py-0.5 text-sm text-lime-400 underline decoration-lime-400/40 underline-offset-4 outline-none hover:decoration-lime-400 focus-visible:ring-2 focus-visible:ring-lime-400">
                {label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </span>
        )}
      </Row>
    </li>
  );
}

const allRoles = groups.flatMap((group) => group.roles);
const roleKey = ({ role, org }) => role + org;

/* The photo has its own place beside the list and fades between roles, so it
   never covers text. Below lg there is no room (or hover), so rows stand alone. */
function PhotoPanel({ active }) {
  return (
    <div aria-hidden="true" className="hidden lg:block">
      <div className="sticky top-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
          {allRoles.map((item) => {
            const shown = `absolute inset-0 h-full w-full transition-[opacity,transform] duration-500 ease-out ${item === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`;
            return item.image ? (
              <img key={roleKey(item)} src={item.image} alt="" className={`${shown} object-cover`} />
            ) : (
              <div key={roleKey(item)} className={`${shown} flex items-end p-6`}>
                <span className="text-5xl font-bold uppercase leading-none tracking-tighter text-lime-400" style={{ fontFamily: "'Oswald', sans-serif" }}>{item.name}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-lg font-medium leading-snug text-white" style={grotesk}>{active.role}</p>
        <p className="mt-1 text-sm leading-relaxed text-zinc-300">{active.description}</p>
      </div>
    </div>
  );
}

/* Group name on the left, its roles on the right, a line between groups. */
function RoleList() {
  const [activeKey, setActiveKey] = useState(roleKey(allRoles[0]));
  const active = allRoles.find((item) => roleKey(item) === activeKey) ?? allRoles[0];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_270px] xl:gap-12">
      <div className="space-y-10">
        {groups.map((group) => (
          <motion.div key={group.id} id={group.id} {...reveal} className="scroll-mt-28 border-t border-zinc-600 pt-6 xl:grid xl:grid-cols-[160px_minmax(0,1fr)] xl:gap-8">
            <h4 className="mb-2 text-xl font-medium leading-tight tracking-tight text-white md:text-2xl xl:pt-3" style={grotesk}>
              {group.title}
            </h4>
            <ul className="[&>li:last-child]:border-0">
              {group.roles.map((item) => (
                <RoleRow key={item.role + item.org} item={item} onActivate={(next) => setActiveKey(roleKey(next))} />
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
      <ImpactStories />

      <div id="internships" className="scroll-mt-28">
        <PartHeading>Internships</PartHeading>
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          {internships.map((item) => (
            <FeaturedCard key={item.org} item={item} />
          ))}
        </div>
      </div>

      <div id="on-campus" className="mt-24 scroll-mt-28 md:mt-36">
        <PartHeading>On-campus involvements</PartHeading>
        <RoleList />
      </div>
    </div>
  );
}
