import type { JSX } from "react";

export default function Container({
  children,
}: {
  children: JSX.Element[] | JSX.Element;
}) {
  return <main className="lg:w-5xl lg:mx-auto">{children}</main>;
}
