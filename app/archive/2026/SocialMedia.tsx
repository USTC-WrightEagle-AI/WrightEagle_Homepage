import Github from "../../assets/github-mark.svg?react";
import Youtube from "../../assets/yt_icon_red_digital.svg?react";
import { GITHUB_URL, YOUTUBE_HOME } from "./constants";

export default function SocialMedia() {
  return (
    <ul className="inline-block">
      <li className="inline">
        <a
          href={GITHUB_URL}
          target="_blank"
          className="hover:brightness-150 transition mr-2"
        >
          <Github className="size-6 inline dark:fill-white" />
        </a>
      </li>
      <li className="inline">
        <a
          href={YOUTUBE_HOME}
          target="_blank"
          className="hover:brightness-150 transition"
        >
          <Youtube className="size-7 inline translate-y-px" />
        </a>
      </li>
    </ul>
  );
}
