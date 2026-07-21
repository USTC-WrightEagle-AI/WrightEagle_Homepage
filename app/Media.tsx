import VideoIcon from "@material-symbols/svg-400/rounded/video_label.svg?react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { YOUTUBE_VIDEO_ID } from "./constants";

export default function Media() {
  const youtubeOriginalURL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
  const youtubeEmbeddedURL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`;
  const [status, setStatus] = useState("pending");
  const timerRef: RefObject<NodeJS.Timeout | null> = useRef(null);
  const skeletonRef: RefObject<HTMLDivElement | null> = useRef(null);
  useEffect(() => {
    if (skeletonRef.current) {
      skeletonRef.current.textContent = "Loading...";
    }
    timerRef.current = setTimeout(() => {
      setStatus("timeout");
    }, 8000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  const handleOnLoad = () => {
    setStatus((prev) => (prev === "pending" ? "loaded" : prev));
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };
  return (
    <section
      id="media"
      className="p-6 scroll-mt-[72px] flex flex-col items-center"
    >
      <h1 className="text-3xl flex items-center gap-2 mb-8">
        <VideoIcon className="size-8" />
        Media
      </h1>
      <div className="border border-secondary rounded-2xl overflow-hidden w-full aspect-video mb-8">
        <div
          ref={skeletonRef}
          className={`p-4 flex justify-center items-center animate-pulse w-full h-full text-secondary ${status === "pending" ? "" : "hidden"}`}
        >
          <noscript>Enable JavaScript to load media.</noscript>
        </div>
        <div
          className={`p-4 flex flex-col justify-center items-center w-full h-full text-secondary ${status === "timeout" ? "" : "hidden"}`}
        >
          <div>
            Unable to load the media. Check your connection, or watch the video
            on{" "}
            <a target="_blank" href={youtubeOriginalURL} className="text-ustc">
              YouTube
            </a>{" "}
            manually.
          </div>
          <div>
            无法加载媒体。检查你的网络情况，或者手动前往{" "}
            <a target="_blank" href={youtubeOriginalURL} className="text-ustc">
              YouTube
            </a>{" "}
            观看。
          </div>
        </div>
        <iframe
          src={youtubeEmbeddedURL}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onLoad={handleOnLoad}
          suppressHydrationWarning={true}
          className={`w-full h-full ${status === "loaded" ? "" : "hidden"}`}
        />
      </div>
    </section>
  );
}
