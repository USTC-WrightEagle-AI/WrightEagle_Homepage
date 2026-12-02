import VideoIcon from "@material-symbols/svg-400/rounded/video_label.svg?react";
import YoutubeIcon from "./assets/yt_icon_red_digital.svg?react";
import { YOUTUBE_VIDEO_ID } from "./constants";

export default function Media() {
  const youtubeURL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
  const youtubeEmbedURL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?playsinline=1&rel=0`;

  return (
    <section id="demo" className="px-6 py-12 scroll-mt-32">
      <h2 className="text-3xl flex items-center justify-center gap-2 mb-8">
        <VideoIcon className="size-8" aria-hidden="true" />
        Demo
      </h2>
      <figure>
        <div className="w-full aspect-video min-h-[200px] overflow-hidden rounded-lg bg-black">
          <iframe
            src={youtubeEmbedURL}
            title="WrightEagle.AI RoboCup@Home 2027 - Task 1: Receptionist"
            aria-describedby="demo-description"
            width={1920}
            height={1080}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block w-full h-full border-0"
          />
        </div>
        <figcaption className="pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold">Task 1: Receptionist</h3>
            <a
              href={youtubeURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ustc hover:underline underline-offset-4"
            >
              <YoutubeIcon className="size-5 shrink-0" aria-hidden="true" />
              Watch on YouTube
            </a>
          </div>
          <p id="demo-description" className="mt-3 leading-relaxed text-secondary">
            The robot completes the guest reception sequence in Task 1: welcoming
            guests, guiding them to their seats, and introducing the two guests to
            each other.
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
