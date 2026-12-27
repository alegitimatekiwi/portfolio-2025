import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

/* CONTACT: one clear invitation, then every way to reach me as a simple list. */
const EMAIL = "ezhang2@scu.edu";
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const links = [
  { label: "LinkedIn", detail: "elainezhangly", href: "https://www.linkedin.com/in/elainezhangly" },
  { label: "Resume", detail: "PDF", href: "/resume.pdf" },
  { label: "GitHub", detail: "alegitimatekiwi", href: "https://github.com/alegitimatekiwi?tab=repositories" },
  { label: "Photography", detail: "ezhang2.myportfolio.com", href: "https://ezhang2.myportfolio.com/" },
  { label: "Personal email", detail: "elaine.zhang.ly@gmail.com", href: "mailto:elaine.zhang.ly@gmail.com" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still visible and clickable */
    }
  };

  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-20" style={grotesk}>
      <div>
        <h2 className="text-5xl font-bold uppercase leading-none tracking-tighter text-white md:text-7xl" style={{ fontFamily: "'Oswald', sans-serif" }}>
          Let's connect<span className="text-lime-400">.</span>
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-300">
          I'm looking for full-time roles starting summer 2027, ideally in the Bay Area. If you're hiring, or just want to talk about data, photography or anime, I'd love to hear from you!
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-lime-400 px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-lime-300 md:text-base"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            className="flex items-center gap-2 rounded-full border border-zinc-600 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-lime-400 hover:text-lime-400"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <p className="mt-8 text-sm text-zinc-400">Based in Santa Clara, California</p>
      </div>

      <ul className="self-end border-t border-white/10">
        {links.map(({ label, detail, href }) => (
          <li key={label} className="border-b border-white/10">
            <a
              href={href}
              {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center gap-4 py-4 transition-[padding,background-color] duration-200 hover:bg-zinc-900 hover:px-4"
            >
              <span className="text-lg font-medium text-white transition-colors group-hover:text-lime-400">{label}</span>
              <span className="ml-auto text-sm text-zinc-400">{detail}</span>
              <ArrowUpRight size={18} className="shrink-0 text-lime-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
