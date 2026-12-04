import PeopleIcon from "@material-symbols/svg-400/rounded/diversity_3.svg?react";

export default function About() {
  return (
    <section
      className="p-6 flex flex-col items-center scroll-mt-[72px]"
      id="about"
    >
      <h1 className="text-3xl flex items-center gap-2 mb-12">
        <PeopleIcon className="size-8" />
        About us
      </h1>
      <div className="flex flex-col gap-6">
        <p>
          The WrightEagle.AI team, formerly known as WrightEagle from the
          University of Science and Technology of China (USTC), won second place
          in RoboCup@Home in 2011, 2013, and 2015, and claimed first place in
          2014. Professor Xiaoping Chen, who supervised the WrightEagle team,
          now serves as an advisor to the WrightEagle.AI team. Adding “.AI” to
          our name signifies a new era — unlike a decade ago, we are now
          rebuilding our robotic software system through artificial intelligence
          technologies.
        </p>
        <p>
          WrightEagle.AI participated in the RoboCup@Home Open Platform League
          at RoboCup 2026 in Incheon, South Korea.
        </p>
      </div>
    </section>
  );
}
