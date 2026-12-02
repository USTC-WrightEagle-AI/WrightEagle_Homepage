import R1Lite from "./assets/R1Lite.png?background=%23ffffff&flatten=true&format=avif;webp;jpg&as=picture";
import Picture from "../../Picture";
import XingChen from "./assets/XINGCHEN robot.png?background=%23ffffff&flatten=true&format=avif;webp;jpg&as=picture";
import RobotIcon from "@material-symbols/svg-400/rounded/robot.svg?react";

export default function Robots() {
  return (
    <section
      id="robots"
      className="p-6 scroll-mt-[72px] flex flex-col items-center"
    >
      <h1 className="text-3xl flex items-center gap-2 mb-12">
        <RobotIcon className="size-8" />
        Robots
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <figure className="border border-secondary rounded-xl relative overflow-hidden aspect-video bg-white">
          <div className="w-2/3 mx-auto">
            <Picture picture={R1Lite} />
          </div>
          <figcaption className="p-2 text-2xl absolute bottom-0 left-0 right-0 text-center backdrop-blur-xl bg-white/80 dark:bg-black/50 backdrop-saturate-180">
            Galaxea
          </figcaption>
        </figure>
        <figure className="border border-secondary rounded-xl relative overflow-hidden aspect-video">
          <Picture picture={XingChen} />
          <figcaption className="p-2 text-2xl absolute bottom-0 left-0 right-0 text-center backdrop-blur-xl bg-white/80 dark:bg-black/50 backdrop-saturate-180">
            XingChen
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
