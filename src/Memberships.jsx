import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";

/* =============================================================================
  OTHER INVOLVEMENTS
  A quiet list after Experience. Each row opens to show the role, one at a time.
  `period`, `detail` (one extra sentence) and `link` are optional.
  =============================================================================
*/
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const now = [
  { name: "ACE Leadership Program", role: "2027 cohort member", detail: "I also mentor younger students in the program." },
  { name: "Possible Tech Accelerator", role: "Fellow" },
  { name: "Civil Society Institute", role: "Member" },
  { name: "Japanese Conversation Table", role: "Participant" },
];
const before = [
  { name: "GetVirtual, SCU Chapter", role: "Project Manager & VP of Internal Relations", period: "Feb 2024 - June 2025", detail: "Led client projects for RealSeq Biosciences and Hale.Nani.Kai.", link: "/projects/realseq" },
  // Add a `period` here when the dates are known.
  { name: "Information Systems Network", role: "Director of Marketing" },
];
const groups = [{ title: "Also part of", items: now }, { title: "Previously", items: before }];

const focus = "rounded outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-4 focus-visible:ring-offset-zinc-950";
const Sign = ({ open }) => <Plus size={16} aria-hidden="true" className={`flex-none transition-transform duration-200 ${open ? "rotate-45 text-lime-400" : "text-zinc-400"}`} />;
const PageLink = ({ to }) => (
  <Link to={to} className={`${focus} inline-flex items-center gap-1.5 text-white underline decoration-zinc-600 underline-offset-4 hover:text-lime-400`}>
    See the work <ArrowRight size={14} />
  </Link>
);

export default function Memberships() {
  const [open, setOpen] = useState(null);
  return (
    <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
      {groups.map(({ title, items }) => (
        <div key={title}>
          <h4 className="mb-2 text-sm text-zinc-400" style={grotesk}>{title}</h4>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {items.map(({ name, role, period, detail, link }) => {
              const isOpen = open === name;
              return (
                <li key={name}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : name)} className={`${focus} flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-white hover:text-lime-400 md:text-base`} style={grotesk}>
                    {name}<Sign open={isOpen} />
                  </button>
                  {isOpen && (
                    <div className="space-y-1 pb-4 pr-8 text-sm leading-relaxed text-zinc-300">
                      <p>{role}{period && `, ${period}`}</p>
                      {detail && <p>{detail}</p>}
                      {link && <p><PageLink to={link} /></p>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
