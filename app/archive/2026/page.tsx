import { Link } from "react-router";
import ArrowBackIcon from "@material-symbols/svg-400/rounded/arrow_back.svg?react";
import Container from "../../Container";
import Navbar from "../../Navbar";
import About from "./About";
import Competitions from "./Competitions";
import Footer from "./Footer";
import Github from "./Github";
import Media from "./Media";
import Publications from "./Publications";
import RealHome from "./RealHome";
import Robots from "./Robots";
import Team from "./Team";

export function meta() {
  return [
    { title: "2026 Archive | WrightEagle.AI" },
    { name: "description", content: "WrightEagle.AI 2026 season archive: team members, robots, publications, video and Team Description Paper." },
  ];
}

export default function Archive2026() {
  const sections = ["Home", "About", "Competitions", "Instructors", "Members", "Juniors", "Interns", "Robots", "Publications", "Media", "GitHub"];
  return (
    <>
      <Navbar season="2026 Archive" items={sections.map((label) => ({ label, href: `#${label.toLowerCase()}` }))} />
      <Container>
        <div className="px-6 pt-6">
          <Link to="/" className="inline-flex items-center gap-2 text-ustc underline underline-offset-4">
            <ArrowBackIcon className="size-5 fill-current" aria-hidden="true" /> 2027 Home
          </Link>
          <p className="mt-3 border-l-2 border-ustc pl-3 text-sm text-secondary">2026 season archive</p>
        </div>
        <RealHome />
        <About />
        <Competitions />
        <Team />
        <Robots />
        <Publications />
        <Media />
        <Github />
      </Container>
      <Footer />
    </>
  );
}
