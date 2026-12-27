import { Fragment, useState } from "react";

/* =============================================================================
  BEYOND WORK
  One sentence. Each interest in it changes the photo beside it.
  =============================================================================
*/
const stock = (id) => `https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop`;

// The stock() images are placeholders: replace them with your own photos.
// Photos show at 6x4; `position` picks which part of a vertical photo stays visible.
const interests = [
  { phrase: "taking photos", image: "/work/shanghai.jpg", position: "50% 62%" },
  { phrase: "traveling", image: "/work/coast.jpg" },
  { phrase: "playing piano", image: stock("1520523839897-bd0b52f945a0") },
  { phrase: "making digital art", image: stock("1560419015-7c427e8ae5ba") },
  { phrase: "watching anime", image: stock("1618336753974-aae8e04506aa") },
  { phrase: "trying out AI tools", image: stock("1485827404703-89b55fcc595e") },
  { phrase: "building websites", image: stock("1547658719-da2b51169166") },
];

export default function BeyondWork() {
  const [active, setActive] = useState(0);
  const last = interests.length - 1;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <p className="text-2xl font-medium leading-normal tracking-tight text-zinc-400 md:text-3xl md:leading-normal" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        When I&rsquo;m off the clock, I&rsquo;m usually{" "}
        {interests.map(({ phrase }, i) => (
          <Fragment key={phrase}>
            {i === last && "or "}
            {/* Keeps the comma on the same line as its phrase. */}
            <span className="inline-block">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                className={`rounded underline decoration-2 underline-offset-[6px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lime-400 ${i === active ? "text-lime-400 decoration-lime-400" : "text-white decoration-zinc-600 hover:text-lime-400"}`}
              >
                {phrase}
              </button>
              {i === last ? "." : ","}
            </span>{" "}
          </Fragment>
        ))}
      </p>
      <div className="relative order-first aspect-[3/2] overflow-hidden rounded-2xl bg-zinc-900 lg:order-none">
        {interests.map(({ phrase, image, position }, i) => (
          <img
            key={phrase}
            src={image}
            alt=""
            loading="lazy"
            style={{ objectPosition: position ?? "50% 30%" }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
