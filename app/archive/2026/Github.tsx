import GithubLookupIcon from "../../assets/GitHub_Lockup_Black.svg?react";
import { GITHUB_URL } from "./constants";

export default function Github() {
  return (
    <section
      className="p-6 flex flex-col items-center scroll-mt-[72px] mb-12"
      id="github"
    >
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full"
      >
        <div className="w-full flex flex-col justify-center items-center">
          <div className="text-3xl mb-4 text-center">Find the Intelligence on</div>
          <GithubLookupIcon className="w-2/3 h-fit fill-black dark:fill-white" />
        </div>
      </a>
    </section>
  );
}
