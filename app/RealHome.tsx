import DownIcon from "@material-symbols/svg-400/rounded/keyboard_arrow_down.svg?react";
import DownloadIcon from "@material-symbols/svg-400/rounded/file_save.svg?react";
import WrightEagle from "./assets/wrighteagle.svg?react";
import SocialMedia from "./SocialMedia";
import { ProtectedEmail } from "./ProtectedMail";

export default function RealHome() {
  const paperUrl = `${import.meta.env.BASE_URL}WrightEagle_AI_Team_Description_Paper.pdf`;

  return (
    <section
      className="h-svh p-6 grid grid-rows-[1fr_auto_1fr] md:flex md:items-center md:justify-center md:h-96 scroll-mt-[72px]"
      id="home"
    >
      <div className="row-2 flex flex-col items-center md:flex-row-reverse md:h-fit md:items-center md:justify-around md:w-full">
        <WrightEagle className="size-80 fill-ustc dark:fill-white" />
        <div className="max-w-[320px] md:w-fit">
          <SocialMedia />
          <h2 className="text-3xl">Welcome!</h2>
          <p className="text-secondary">Best regards from WrightEagle.AI!</p>
          <ProtectedEmail
            mail="d3JpZ2h0ZWFnbGVhaUBnbWFpbC5jb20="
            className="fill-ustc text-ustc"
          />
          <a
            href={paperUrl}
            className="p-4 mt-2 bg-ustc w-full rounded-xl flex gap-1 justify-center items-center text-white hover:shadow-sm hover:shadow-ustc transition-shadow md:w-fit"
          >
            <DownloadIcon className="size-6 fill-white" />
            Team Description Paper
          </a>
        </div>
      </div>
      <div className="flex flex-col justify-end items-center row-3 animate-slow-bounce md:hidden">
        <div className="text-center">Scorll down for more information</div>
        <DownIcon className="size-8" />
      </div>
    </section>
  );
}
