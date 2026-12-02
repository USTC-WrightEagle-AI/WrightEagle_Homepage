import HistoryIcon from "@material-symbols/svg-400/rounded/history.svg?react";
import DownloadIcon from "@material-symbols/svg-400/rounded/file_save.svg?react";
import WrightEagle from "./assets/wrighteagle.svg?react";
import SocialMedia from "./SocialMedia";
import { ProtectedEmail } from "./ProtectedMail";

export default function RealHome() {
  return (
    <section
      className="px-6 py-10 md:py-16 scroll-mt-32"
      id="home"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row-reverse md:justify-between">
        <WrightEagle className="w-44 max-w-full h-auto fill-ustc dark:fill-white md:w-64" role="img" aria-label="WrightEagle.AI team emblem" />
        <div className="w-full min-w-0 md:w-auto">
          <p className="mb-3 text-ustc font-medium">RoboCup@Home 2027</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">WrightEagle.AI</h1>
          <p className="mt-4 mb-6 max-w-md text-secondary">University of Science and Technology of China</p>
          <SocialMedia />
          <ProtectedEmail
            mail="d3JpZ2h0ZWFnbGVhaUBnbWFpbC5jb20="
            className="mt-3 block break-all fill-ustc text-ustc"
          />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={`${import.meta.env.BASE_URL}WrightEagle_AI_TDP_2027.pdf`}
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-lg bg-ustc px-4 py-3 text-center text-white hover:shadow-sm hover:shadow-ustc transition-shadow"
            >
              <DownloadIcon className="size-5 shrink-0 fill-current" aria-hidden="true" />
              <span>2027 Team Description Paper</span>
            </a>
            <a
              href="#past-seasons"
              className="inline-flex items-center gap-2 text-ustc underline underline-offset-4"
            >
              <HistoryIcon className="size-5 fill-current" aria-hidden="true" />
              Past Seasons
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
