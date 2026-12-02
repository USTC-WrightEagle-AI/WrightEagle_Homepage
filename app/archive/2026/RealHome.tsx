import DownloadIcon from "@material-symbols/svg-400/rounded/file_save.svg?react";
import WrightEagle from "../../assets/wrighteagle.svg?react";
import SocialMedia from "./SocialMedia";
import { ProtectedEmail } from "../../ProtectedMail";

export default function RealHome() {
  const paperUrl = `${import.meta.env.BASE_URL}archive/2026/WrightEagle_AI_Team_Description_Paper_2026.pdf`;

  return (
    <section
      className="p-6 py-10 md:flex md:items-center md:justify-center md:min-h-96 scroll-mt-32"
      id="home"
    >
      <div className="row-2 flex flex-col items-center md:flex-row-reverse md:h-fit md:items-center md:justify-around md:w-full">
        <WrightEagle className="w-56 max-w-full h-auto fill-ustc dark:fill-white md:w-72" />
        <div className="max-w-[320px] md:w-fit">
          <SocialMedia />
          <h1 className="text-3xl">WrightEagle.AI 2026</h1>
          <p className="text-secondary">Best regards from WrightEagle.AI!</p>
          <ProtectedEmail
            mail="d3JpZ2h0ZWFnbGVhaUBnbWFpbC5jb20="
            className="fill-ustc text-ustc"
          />
          <a
            href={paperUrl}
            className="p-4 mt-2 bg-ustc w-full rounded-lg flex gap-1 justify-center items-center text-white hover:shadow-sm hover:shadow-ustc transition-shadow md:w-fit"
          >
            <DownloadIcon className="size-6 fill-white" />
            2026 Team Description Paper
          </a>
        </div>
      </div>
    </section>
  );
}
