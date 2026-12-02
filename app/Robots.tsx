import R1Lite from "./assets/R1Lite.png?background=%23ffffff&flatten=true&format=avif;webp;jpg&as=picture";
import Picture from "./Picture";
import Shihe from "./assets/shihe-r1-pro.png?w=768&background=%23ffffff&flatten=true&format=avif;webp;jpg&as=picture";
import RobotIcon from "@material-symbols/svg-400/rounded/robot.svg?react";

export default function Robots() {
  return (
    <section
      id="robots"
      className="px-6 py-12 scroll-mt-32"
    >
      <h2 className="text-3xl flex items-center justify-center gap-2 mb-8">
        <RobotIcon className="size-8" aria-hidden="true" />
        Robots
      </h2>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
        <figure className="min-w-0">
          <div className="h-80 bg-white p-4 md:h-96">
            <Picture
              picture={Shihe}
              className="block h-full [&_img]:h-full [&_img]:w-full [&_img]:object-contain"
              alt="Full view of the Shihe R1 Pro dual-arm service robot"
            />
          </div>
          <figcaption className="pt-5">
            <p className="text-sm font-medium text-ustc">Competition platform</p>
            <h3 className="mt-1 text-2xl font-semibold">Shihe R1 Pro</h3>
            <p className="mt-3 leading-relaxed text-secondary">
              Our dual-arm service robot for RoboCup@Home 2027 integrates speech
              interaction, person recognition, autonomous navigation, and
              object grasping. All computation runs onboard the robot.
            </p>
          </figcaption>
        </figure>
        <figure className="min-w-0">
          <div className="h-80 bg-white p-4 md:h-96">
            <Picture
              picture={R1Lite}
              className="block h-full [&_img]:h-full [&_img]:w-full [&_img]:object-contain"
              alt="Full view of the Galaxea R1 Lite research and testing robot"
            />
          </div>
          <figcaption className="pt-5">
            <p className="text-sm font-medium text-ustc">Research and testing platform</p>
            <h3 className="mt-1 text-2xl font-semibold">Galaxea R1 Lite</h3>
            <p className="mt-3 leading-relaxed text-secondary">
              Galaxea R1 Lite supports our research, software development, and
              testing alongside the R1 Pro competition platform.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
