import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import useGoBack from "./useGoBack";

// Average daily crimes within 100 m of a bar or full-liquor restaurant (license types 47 and 48),
// all sports, from the lab's merged daily data. "games" is the number of home game days.
const GAME_DAYS = [
  { city: "Santa Clara", home: 28.1, none: 17.0, games: 40 },
  { city: "San Diego", home: 39.4, none: 34.3, games: 330 },
  { city: "Los Angeles", home: 58.5, none: 52.1, games: 1539 },
  { city: "San Francisco", home: 134, none: 127, games: 923 },
  { city: "Oakland", home: 29.8, none: 29.0, games: 971 },
  { city: "Sacramento", home: 115, none: 113, games: 180 },
  { city: "San Jose", home: 83.5, none: 83.6, games: 382 },
].map((row) => ({ ...row, change: Math.round((row.home / row.none - 1) * 100) }));

const MAX_CHANGE = 70;

const display = { fontFamily: "'Space Grotesk', sans-serif" };

const BarMap = ({ children }) => {
  const [cities, setCities] = useState([]);
  const [active, setActive] = useState("sf");

  useEffect(() => {
    let alive = true;
    import("./data/bars.json").then((m) => alive && setCities(m.default));
    return () => {
      alive = false;
    };
  }, []);

  const city = cities.find((c) => c.id === active);

  return (
    <figure className="grid gap-x-12 gap-y-8 pt-12 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:pt-14">
      {children}
      <div className="order-3 lg:col-start-1 lg:self-end">
        <div className="grid grid-cols-2 gap-x-8" role="group" aria-label="Choose a city">
          {cities.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={c.id === active}
              onClick={() => setActive(c.id)}
              className={`flex items-baseline justify-between gap-3 border-b py-2.5 text-left text-[15px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-400 ${
                c.id === active ? "border-lime-400 text-white" : "border-zinc-800 text-zinc-400 hover:text-white"
              }`}
            >
              <span>{c.name}</span>
              <span className="text-sm tabular-nums">{c.count.toLocaleString("en-US")}</span>
            </button>
          ))}
        </div>
        <figcaption className="mt-6 text-sm leading-relaxed text-zinc-400">
          Each dot is a place licensed to serve alcohol. The green ones are within 1&nbsp;km of{" "}
          {city ? city.stadiums.map((s) => s.name).join(", ").replace(/, ([^,]*)$/, " or $1") : "a stadium"}.
          {active === "la" && " It only has addresses listed as Los Angeles, so areas like the Valley and Venice are missing."}
        </figcaption>
      </div>

      <div className="order-2 h-[24rem] sm:h-[34rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[46rem]">
        {city && (
          <svg
            key={city.id}
            viewBox={`0 0 ${city.w} ${city.h}`}
            className="h-full w-full"
            role="img"
            aria-label={`Map of ${city.count.toLocaleString("en-US")} licensed places in ${city.name}, ${city.near} of them within 1 km of a stadium`}
          >
            <path d={city.far} stroke="#f5f2ea" strokeOpacity="0.7" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d={city.close} stroke="#a3e635" strokeWidth="7.5" strokeLinecap="round" fill="none" />
            {city.stadiums.map((s) => (
              <circle key={s.name} cx={s.x} cy={s.y} r={city.km} fill="none" stroke="#a3e635" strokeWidth="1.5" />
            ))}
          </svg>
        )}
      </div>
    </figure>
  );
};

const GameDayChart = () => (
  <figure>
    <h3 className="text-lg font-medium text-white" style={display}>
      Crime near bars on home game days, compared with days with no game
    </h3>
    <ul className="mt-8 space-y-1">
      {GAME_DAYS.map((row) => (
        <li
          key={row.city}
          tabIndex={0}
          className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-4 py-2 outline-none sm:grid-cols-[9rem_1fr]"
        >
          <span className="text-[15px] text-zinc-300 group-hover:text-white group-focus:text-white">{row.city}</span>
          <span className="flex items-center gap-3 border-l border-zinc-600">
            <span
              className="h-4 rounded-r bg-lime-400"
              style={{ width: `${(Math.max(row.change, 0) / MAX_CHANGE) * 85}%` }}
            />
            <span className="whitespace-nowrap text-[15px] tabular-nums text-white">
              {row.change > 0 ? `+${row.change}%` : "No difference"}
            </span>
          </span>
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full right-0 z-10 hidden rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 shadow-xl group-hover:block group-focus:block"
          >
            {row.home} crimes a day vs {row.none} with no game, over {row.games.toLocaleString("en-US")} home game days
          </span>
        </li>
      ))}
    </ul>
    <figcaption className="mt-6 text-sm leading-relaxed text-zinc-400">
      Average daily crimes within 100&nbsp;m of a bar or full-liquor restaurant, all sports. Years vary by city, from 2015
      to 2025. San Diego is county level. Santa Clara has only 40 home game days, so its number is the least certain.
    </figcaption>
    <details className="mt-4 text-sm text-zinc-400">
      <summary className="cursor-pointer hover:text-white">See the numbers</summary>
      <table className="mt-4 w-full max-w-xl text-left tabular-nums">
        <thead className="text-zinc-300">
          <tr className="border-b border-zinc-700">
            <th className="py-2 font-medium">City</th>
            <th className="py-2 text-right font-medium">Home game</th>
            <th className="py-2 text-right font-medium">No game</th>
            <th className="py-2 text-right font-medium">Home games</th>
          </tr>
        </thead>
        <tbody>
          {GAME_DAYS.map((row) => (
            <tr key={row.city} className="border-b border-zinc-800">
              <td className="py-2">{row.city}</td>
              <td className="py-2 text-right">{row.home}</td>
              <td className="py-2 text-right">{row.none}</td>
              <td className="py-2 text-right">{row.games.toLocaleString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  </figure>
);

const Note = ({ title, children }) => (
  <div>
    <h3 className="text-xl font-medium text-white" style={display}>{title}</h3>
    <div className="mt-3 max-w-prose space-y-4 text-[17px] leading-relaxed text-zinc-300">{children}</div>
  </div>
);

const EconometricsProject = () => {
  const goBack = useGoBack();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
  <div className="min-h-screen overflow-x-hidden bg-zinc-950 px-6 py-8 text-zinc-300 md:px-12">
    <div className="mx-auto max-w-6xl">
      <button type="button" onClick={goBack} className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white">
        <ArrowLeft size={16} /> Back
      </button>

      <BarMap>
        <header className="order-1 lg:col-start-1">
          <h1 className="text-balance text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl" style={display}>
            Does crime go up when there&rsquo;s a game?
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-300">
            I worked on this with the Santa Clara Urban Issues Research Lab. One idea was that people watch games in bars,
            so I built the map of where those bars are. It covers 12,205 licensed places across seven parts of California.
          </p>
          <p className="mt-4 text-sm text-lime-400">Work in progress</p>
        </header>
      </BarMap>

      <section className="mt-24 grid gap-12 md:mt-32 md:grid-cols-2 md:gap-16">
        <Note title="Building the map">
          <p>
            I started with California&rsquo;s alcohol licenses and cleaned them in R. To place each address on the map, I ran
            it through the Census geocoder first, then used ArcGIS for the ones it couldn&rsquo;t match.
          </p>
        </Note>
        <Note title="Checking the bars">
          <p>
            I also had to know which bars were actually open when a game was on. The licenses had dates, but I wanted to be
            sure they were right. So I went through old Google Street View photos and looked for each bar in my sample. (One
            building was blocked by a train.) The dates mostly held up.
          </p>
        </Note>
      </section>

      <section className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-white md:text-4xl" style={display}>What we found so far</h2>
          <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-zinc-300">
            In most cities, crime near bars was higher on home game days. San Jose showed no difference. These are early
            averages, so we can&rsquo;t say yet how much of it is because of the games.
          </p>
        </div>
        <GameDayChart />
      </section>

      <section className="mt-28 border-t border-zinc-800 pb-24 pt-16 md:mt-40 md:pt-24">
        <h2 className="max-w-3xl text-balance text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl" style={display}>
          Who does a higher minimum wage reach?
        </h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-zinc-300">
            <p>
              For my econometrics class, I looked at whether raising the minimum wage changes what people in low-wage jobs
              earn.
            </p>
            <p>
              It showed up near the bottom. When the minimum wage was $1 higher, the wage that a quarter of workers earn less
              than was about 11 cents an hour higher. For the wage in the middle, I found no clear change.
            </p>
          </div>
          <figure>
            <table className="w-full text-left text-[15px] tabular-nums">
              <thead>
                <tr className="border-b border-zinc-600 text-zinc-300">
                  <th className="py-3 font-normal"><span className="sr-only">Measure</span></th>
                  <th className="py-3 text-right font-normal">Lowest 25%</th>
                  <th className="py-3 text-right font-normal">Median wage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-white">
                  <th className="pt-4 font-normal">Minimum wage</th>
                  <td className="pt-4 text-right text-xl">0.105**</td>
                  <td className="pt-4 text-right text-xl">&minus;0.068</td>
                </tr>
                <tr className="border-b border-zinc-800 text-zinc-400">
                  <th className="pb-4 font-normal">Standard error</th>
                  <td className="pb-4 text-right">(0.010)</td>
                  <td className="pb-4 text-right">(0.109)</td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <th className="py-3 font-normal">Observations</th>
                  <td className="py-3 text-right">216</td>
                  <td className="py-3 text-right">216</td>
                </tr>
                <tr className="border-b border-zinc-600">
                  <th className="py-3 font-normal">R&sup2;</th>
                  <td className="py-3 text-right">0.963</td>
                  <td className="py-3 text-right">0.724</td>
                </tr>
              </tbody>
            </table>
            <figcaption className="mt-4 text-sm leading-relaxed text-zinc-400">
              Fixed effects for state and year, with state time trends. Standard errors clustered by state. ** p &lt; 0.01
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  </div>
  );
};

export default EconometricsProject;
