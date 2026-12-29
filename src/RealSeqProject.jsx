import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import BackButton from "./BackButton";

/* =============================================================================
  GETVIRTUAL
  Same layout and fonts as the other company pages. Orange is GetVirtual's own
  color, and each client gets a color from their own brand.
  =============================================================================
*/
const oswald = { fontFamily: "'Oswald', sans-serif" };
const grotesk = { fontFamily: "'Space Grotesk', sans-serif" };

const LinkButton = ({ href, color, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-2 rounded-full border py-2.5 pl-5 pr-4 text-base font-medium outline-none transition-colors duration-300 hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-white ${color}`} style={grotesk}>
    {children}
    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </a>
);

// Each photo's place in its pile, as percentages, so piles shrink on phones.
const Pile = ({ ratio, photos }) => (
  <div className="relative mx-auto w-full max-w-[24rem] md:max-w-[33rem]" style={{ aspectRatio: ratio }}>
    {photos.map(({ src, alt, ...spot }) => (
      <img key={src} src={src} alt={alt} loading="lazy" style={spot} className="absolute rounded-2xl object-cover ring-[5px] ring-zinc-950 md:ring-[7px]" />
    ))}
  </div>
);

const Client = ({ title, color, pile, flip, more, children }) => (
  <section className="border-t border-zinc-700 py-12 md:py-16">
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div className={flip ? "md:order-last" : ""}><Pile {...pile} /></div>
      <div className="space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg md:leading-relaxed">
        <h2 className={`text-3xl font-bold uppercase leading-tight tracking-tighter md:text-4xl ${color}`} style={oswald}>{title}</h2>
        {children}
      </div>
    </div>
    {more}
  </section>
);

// What I did, as rows of [short label, description].
const Rows = ({ items }) => (
  <dl className="grid gap-x-16 gap-y-7 md:grid-cols-2">
    {items.map(([label, text]) => (
      <div key={label}>
        <dt className="text-lg font-medium text-white" style={grotesk}>{label}</dt>
        <dd className="mt-1 text-base leading-relaxed text-zinc-300">{text}</dd>
      </div>
    ))}
  </dl>
);

const haleNaniKaiStats = [
  ["+212%", "accounts reached"],
  ["8,102", "views"],
  ["283", "interactions"],
  ["+21%", "followers"],
];

const haleNaniKaiWork = [
  ["Instagram strategy", "Maintained a 16-page strategy document with content pillars and shot lists."],
  ["Influencer outreach", "Led outreach for two tiers of influencers on TikTok and Instagram, plus local photographers."],
  ["Local collaborations", "Secured collaborations with local businesses, like food trucks, for visibility."],
  ["Audits", "Delivered an Instagram profile audit and a website SEO audit with changes they could act on."],
];

const realSeqWork = [
  ["Content strategy", "Analyzed top-of-funnel (awareness) and bottom-of-funnel (conversion) content to reach niche biotech sales groups."],
  ["Technical translation", "Turned complex concepts like NGS and RNA fragments into storyboarded LinkedIn posts for a professional audience."],
];

const managerWork = [
  ["Running the project", "Drafted contracts, proposals and invoices, and kept task lists so the team stayed accountable."],
  ["Planning", "Turned industry research into project roadmaps, and business goals into weekly tasks for the team."],
  ["Client interviews", "Led interviews to find out what was holding each client back, like low B2B engagement."],
  ["Analytics and reporting", "Produced traffic reports and used the data to adjust our strategies."],
];

const chapterWork = [
  ["Course curriculum", "Project management workflows like contracts and milestones, plus Wix, SEO, social algorithms and Zapier."],
  ["Weekly sessions", "Hosted weekly workshops for mentorship, deliverable reviews and client role-play before members met real clients."],
];

const haleNaniKai = {
  ratio: "530 / 540",
  photos: [
    { src: "/work/getvirtual/feed-1.jpg", alt: "Six posts from Hale Nani Kai's Instagram, including the coastline, a local lunch and a beach essentials post", left: "1%", top: "3%", width: "46%", height: "63%", rotate: "-4deg" },
    { src: "/work/getvirtual/feed-2.jpg", alt: "Six more posts, including the house, a beach bar and a Kauai itinerary post", left: "50%", top: "1%", width: "47%", height: "65%", rotate: "3deg" },
    { src: "/work/getvirtual/profile.jpg", alt: "Hale Nani Kai's updated Instagram profile with a new logo, bio and highlights", left: "22%", top: "45%", width: "56%", height: "53%", rotate: "-1.5deg" },
  ],
};

const realSeq = {
  ratio: "530 / 550",
  photos: [
    { src: "/work/getvirtual/realseq-promo.jpg", alt: "RealSeq LinkedIn post offering a free bioinformatics service with a kit", left: "20%", top: "2%", width: "78%", height: "45%", rotate: "3deg" },
    { src: "/work/getvirtual/realseq-services.jpg", alt: "RealSeq LinkedIn post introducing its small RNA sequencing services, with a drawing of a scientist at a microscope", left: "2%", top: "27%", width: "73%", height: "70%", rotate: "-3deg" },
  ],
};

const chapter = {
  ratio: "530 / 470",
  photos: [
    { src: "/work/getvirtual/meeting.jpg", alt: "The GetVirtual team working around a table with notes on the whiteboard", left: "1%", top: "3%", width: "72%", height: "61%", rotate: "-3deg" },
    { src: "/work/getvirtual/course.jpg", alt: "The Canvas training course, with weekly modules on GetVirtual's workflow and Wix", left: "20%", top: "43%", width: "78%", height: "56%", rotate: "2deg" },
  ],
};

export default function RealSeqProject() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const sea = "border-[#7dbcd9] text-[#7dbcd9] hover:bg-[#7dbcd9]";
  const leaf = "border-[#a5cb5b] text-[#a5cb5b] hover:bg-[#a5cb5b]";
  const orange = "border-[#f38350] text-[#f38350] hover:bg-[#f38350]";

  return (
    <main className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 pb-24 pt-8 text-zinc-300 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <BackButton accent="group-hover:bg-[#f38350]" />

        <header className="flex flex-col gap-5 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-10 md:pb-10 md:pt-14">
          <h1 className="text-6xl font-bold uppercase leading-none tracking-tighter text-white sm:text-8xl lg:text-9xl" style={oswald}>
            GetVirtual<span className="ml-[0.07em] text-[#f38350]">.</span>
          </h1>
          <div className="text-sm leading-relaxed md:text-right lg:text-base">
            <p className="font-medium text-white" style={grotesk}>Project Manager &amp; VP of Internal Relations</p>
            <p>SCU Chapter</p>
            <p className="text-zinc-400">February 2024 - June 2025</p>
          </div>
        </header>

        <img src="/work/beatthelock.jpg" alt="The GetVirtual team laughing with props after finishing an escape room" className="aspect-[4/3] w-full rounded-2xl object-cover min-[480px]:aspect-[2/1]" style={{ objectPosition: "50% 45%" }} />
        <p className="max-w-3xl py-10 text-pretty text-xl font-medium leading-snug tracking-tight text-white md:py-14 md:text-2xl md:leading-snug" style={grotesk}>
          GetVirtual is a student-run organization that helps small businesses build their online presence. I led two client
          projects, a vacation rental in Kauai and a biotech startup, and helped build our SCU chapter.
        </p>

        <Client
          title="Hale Nani Kai"
          color="text-[#7dbcd9]"
          pile={haleNaniKai}
          more={
            <div className="mt-12 space-y-10 md:mt-16 md:space-y-12">
              <div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-8 min-[480px]:grid-cols-4">
                  {haleNaniKaiStats.map(([value, label]) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-sm text-zinc-400 md:text-base">{label}</dt>
                      <dd className="text-4xl font-medium tracking-tight text-[#7dbcd9] md:text-6xl" style={grotesk}>{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-sm text-zinc-400">Over 90 days, November 2024 to February 2025</p>
              </div>
              {/* Column widths match the screenshots, so all three line up in height. */}
              <div className="grid grid-cols-[0.567fr_0.505fr] gap-3 min-[480px]:grid-cols-[0.945fr_0.567fr_0.505fr] md:gap-5">
                <img src="/work/getvirtual/analytics-growth.jpg" alt="Profile growth report: 131 followers, up 21.3%, and 6,990 impressions from November 2024 to February 2025" loading="lazy" className="col-span-2 w-full rounded-xl min-[480px]:col-span-1 md:rounded-2xl" />
                <img src="/work/getvirtual/analytics-views.jpg" alt="Instagram insights: 8,102 views and 2,726 accounts reached, up 212%, over 90 days" loading="lazy" className="w-full rounded-xl md:rounded-2xl" />
                <img src="/work/getvirtual/analytics-interactions.jpg" alt="Instagram insights: 283 interactions over 90 days" loading="lazy" className="w-full rounded-xl md:rounded-2xl" />
              </div>
              <Rows items={haleNaniKaiWork} />
            </div>
          }
        >
          <p>
            Hale Nani Kai is a vacation rental on Kauai&rsquo;s south shore. They relied heavily on third-party platforms and
            wanted more people to book with them directly, so my team of three planned their Instagram: what to post, which
            photos to take, and which local businesses and influencers to work with.
          </p>
          <p>
            Google Analytics also said most visitors were typing in the website themselves, which seemed odd. Links from
            emails and messaging apps get counted that way too, so I wrote a report on this &ldquo;dark traffic&rdquo; and
            proposed UTM tracking, which they handed off to their developers.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <LinkButton href="/strategy.pdf" color={sea}>Instagram strategy</LinkButton>
            <LinkButton href="https://www.instagram.com/hale.nani.kai/" color={sea}>Their Instagram</LinkButton>
          </div>
        </Client>

        <Client title="RealSeq Biosciences" color="text-[#a5cb5b]" pile={realSeq} flip more={<div className="mt-12 md:mt-14"><Rows items={realSeqWork} /></div>}>
          <p>
            RealSeq is a biotech startup specializing in RNA fragmentomics. With a small team, they didn&rsquo;t have the
            resources to keep an active LinkedIn and reach B2B buyers and sponsors. My team of five had to understand the
            science first, then turn it into posts that people would actually want to read.
          </p>
          <blockquote className="text-pretty pt-3 text-xl font-medium leading-snug tracking-tight text-white lg:text-2xl lg:leading-snug" style={grotesk}>
            &ldquo;The GetVirtual team was able to effectively present RealSeq&rsquo;s biotechnology products and services
            which can be difficult to do for a general audience. We really enjoyed working with the energetic, professional,
            and talented SCU GetVirtual team!&rdquo;
          </blockquote>
          <p className="text-base">Anne Scholz, Co-founder/COO of RealSeq Biosciences</p>
          <div className="flex flex-wrap gap-3 pt-3">
            <LinkButton href="https://www.linkedin.com/feed/update/urn:li:activity:7208612476374982657/" color={leaf}>See the post</LinkButton>
            <LinkButton href="https://www.realseq.com/" color={leaf}>Their website</LinkButton>
          </div>
        </Client>

        <section className="border-t border-zinc-700 py-12 md:py-16">
          <h2 className="mb-8 text-3xl font-bold uppercase leading-tight tracking-tighter text-white md:text-4xl" style={oswald}>As the project manager</h2>
          <Rows items={managerWork} />
        </section>

        <Client title="Our chapter" color="text-[#f38350]" pile={chapter} more={<div className="mt-12 md:mt-14"><Rows items={chapterWork} /></div>}>
          <p>
            I also worked with other members on our chapter&rsquo;s website, and built a training course on Canvas so new members
            could learn how to run a client project, from contracts to Wix, before getting their own.
          </p>
          <div className="pt-3">
            <LinkButton href="https://scugetvirtual.wixsite.com/scugv" color={orange}>Chapter website</LinkButton>
          </div>
        </Client>
      </div>
    </main>
  );
}
