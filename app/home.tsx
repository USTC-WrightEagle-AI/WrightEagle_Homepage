import About from "./About";
import Container from "./Container";
import Footer from "./Footer";
import Media from "./Media";
import Navbar from "./Navbar";
import PastSeasons from "./PastSeasons";
import Publications from "./Publications";
import RealHome from "./RealHome";
import Robots from "./Robots";
import Team from "./Team";

export function meta() {
  return [
    { title: "WrightEagle.AI | RoboCup@Home 2027" },
    { name: "description", content: "WrightEagle.AI at the University of Science and Technology of China. RoboCup@Home 2027 and past seasons." },
  ];
}

export default function Home() {
  const topic = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Robots", href: "#robots" },
    { label: "Demo", href: "#demo" },
    { label: "Instructors", href: "#instructors" },
    { label: "Members", href: "#members" },
    { label: "Interns", href: "#interns" },
    { label: "Publications", href: "#publications" },
    { label: "Past Seasons", href: "#past-seasons" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <>
      <Navbar items={topic} season="2027" />
      <Container>
        <RealHome />
        <About />
        <Robots />
        <Media />
        <Team />
        <Publications />
        <PastSeasons />
      </Container>
      <Footer />
    </>
  );
}
