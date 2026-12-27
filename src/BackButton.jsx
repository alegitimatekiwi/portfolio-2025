import { ArrowLeft } from "lucide-react";
import useGoBack from "./useGoBack";

/*
  The one back button every project page uses: always the top left corner of the
  page, with the same round arrow as the home page cards. `accent` is the hover
  color. The outer box holds its place so the page content starts below it.
*/
export default function BackButton({ accent = "group-hover:bg-lime-400" }) {
  const goBack = useGoBack();
  return (
    <div className="h-14 md:h-12">
      <button
        type="button"
        onClick={goBack}
        className="group absolute left-6 top-6 z-20 inline-flex items-center gap-3 rounded-full pr-3 text-base font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-white md:left-10 md:top-8"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-[#f5f2ea] text-zinc-950 transition-all duration-300 group-hover:-translate-x-1 ${accent}`}>
          <ArrowLeft size={18} />
        </span>
        Back
      </button>
    </div>
  );
}
