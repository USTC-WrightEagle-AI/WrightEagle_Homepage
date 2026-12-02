import TrophyIcon from "@material-symbols/svg-400/rounded/trophy.svg?react";
import CalendarIcon from "@material-symbols/svg-400/rounded/calendar_month.svg?react";

export default function Competitions() {
  const timeline = [
    { year: 2016, result: "3rd" },
    { year: 2015, result: "2nd" },
    { year: 2014, result: "1st" },
    { year: 2013, result: "2nd" },
    { year: 2011, result: "2nd" },
  ];
  return (
    <section
      className="p-6 flex flex-col items-center scroll-mt-[72px]"
      id="competitions"
    >
      <h1 className="text-3xl flex items-center gap-2 mb-12">
        <TrophyIcon className="size-8" />
        Competitions
      </h1>
      <ol className="w-full min-w-0">
        {timeline.map((item, index) => {
          const content = (
            <>
              <div>RoboCup@Home</div>
              <div className="flex items-center gap-1 text-ustc">
                <TrophyIcon className="size-4 fill-ustc" />
                {item.result}
              </div>
              <div className="flex items-center gap-1 text-secondary">
                <CalendarIcon className="size-4 fill-secondary" />
                {item.year}
              </div>
            </>
          );
          return (
            <li
              key={`competitions-${index}`}
              className="grid grid-cols-[1fr_auto_1fr] min-h-24"
            >
              <div className="place-self-end self-start">{index % 2 === 0 ? content : null}</div>
              <div>
                <div className="w-6 h-6 rounded-full bg-ustc mx-4"></div>
                {index + 1 !== timeline.length ? (
                  <div className="w-px h-full bg-ustc mx-auto"></div>
                ) : null}
              </div>
              <div className="place-self-start self-start">{index % 2 !== 0 ? content : null}</div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
