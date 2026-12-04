import { Link } from "react-router";
import ArrowIcon from "@material-symbols/svg-400/rounded/arrow_forward.svg?react";
import DownloadIcon from "@material-symbols/svg-400/rounded/file_save.svg?react";
import HistoryIcon from "@material-symbols/svg-400/rounded/history.svg?react";
import ExternalLinkIcon from "@material-symbols/svg-400/rounded/open_in_new.svg?react";
import R1Lite from "./archive/2026/assets/R1Lite.png?background=%23ffffff&flatten=true&format=avif;webp;jpg&as=picture";
import Picture from "./Picture";

export default function PastSeasons() {
  return (
    <section id="past-seasons" className="px-6 pt-8 pb-16 scroll-mt-32">
      <h2 className="mb-8 flex items-center justify-center gap-2 text-3xl">
        <HistoryIcon className="size-8" aria-hidden="true" />
        Past Seasons
      </h2>
      <article className="grid overflow-hidden rounded-lg border border-neutral-300 sm:grid-cols-[200px_1fr] dark:border-neutral-700">
        <div className="flex h-52 items-center justify-center bg-white p-4 sm:h-full">
          <Picture picture={R1Lite} className="block w-44 [&>img]:h-44 [&>img]:w-full [&>img]:object-contain sm:[&>img]:h-64" alt="Galaxea R1 Lite from the 2026 team archive" />
        </div>
        <div className="min-w-0 p-6 sm:p-8">
          <p className="mb-2 text-sm text-secondary">RoboCup@Home Open Platform League</p>
          <h3 className="text-3xl font-semibold">2026</h3>
          <p className="mt-2 text-secondary">Incheon, South Korea</p>
          <p className="mt-4">
            WrightEagle.AI participated in the 2026 RoboCup@Home international
            competition.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4">
            <Link to="/archive/2026/" className="inline-flex items-center gap-2 text-ustc underline underline-offset-4">
              View 2026 archive <ArrowIcon className="size-5 fill-current" aria-hidden="true" />
            </Link>
            <a href={`${import.meta.env.BASE_URL}archive/2026/WrightEagle_AI_Team_Description_Paper_2026.pdf`} className="inline-flex items-center gap-2 text-ustc underline underline-offset-4">
              <DownloadIcon className="size-5 fill-current" aria-hidden="true" /> 2026 TDP
            </a>
            <a href="https://athome.robocup.org/2026-qualified-teams/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ustc underline underline-offset-4">
              Official team list <ExternalLinkIcon className="size-5 shrink-0 fill-current" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
