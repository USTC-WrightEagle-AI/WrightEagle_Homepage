import GlobeIcon from "@material-symbols/svg-400/rounded/globe_asia.svg?react";
import type React from "react";
import { ProtectedEmail } from "./ProtectedMail";

export interface Individual {
  name: string;
  email: string;
  title?: string;
  homepage?: string;
  school?: string;
}

export default function Roster({
  individuals,
  title,
  icon,
}: {
  individuals: Individual[];
  title: string;
  icon: React.ReactElement;
}) {
  return (
    <section
      className="p-6 flex flex-col items-center scroll-mt-[72px]"
      id={title.trim().toLocaleLowerCase()}
    >
      <h1 className="text-3xl flex items-center gap-2 mb-12">
        {icon}
        {title}
      </h1>
      <ul className="flex flex-wrap w-full justify-center gap-8 max-w-4xl">
        {individuals.map((v, idx) => (
          <li
            key={`roster-${idx}-${v.name}`}
            className="w-68 p-4 border border-secondary rounded-xl"
          >
            <div className="text-2xl">{v.name}</div>
            {v.title ? (
              <div className="text-secondary -mt-1">{v.title}</div>
            ) : null}
            {v.school ? (
              <div className="text-secondary -mt-1 leading-5">{v.school}</div>
            ) : null}
            <ProtectedEmail
              mail={v.email}
              className="text-ustc fill-ustc hover:underline gap-1 break-all"
            />
            {v.homepage ? (
              <a
                href={v.homepage}
                target="_blank"
                className="text-ustc fill-ustc underline flex items-center gap-1 transition-colors"
              >
                <GlobeIcon className="size-4" />
                Homepage
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
