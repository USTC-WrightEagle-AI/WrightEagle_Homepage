import About from "./About";
import Competitions from "./Competitions";
import Container from "./Container";
import Footer from "./Footer";
import Github from "./Github";
import Media from "./Media";
import Navbar from "./Navbar";
import Publications from "./Publications";
import RealHome from "./RealHome";
import Robots from "./Robots";
import Team from "./Team";

export default function Home() {
  const topic = [
    "Home",
    "About",
    "Competitions",
    "Instructors",
    "Members",
    "Juniors",
    "Robots",
    "Publications",
    "Media",
    "GitHub",
  ];
  return (
    <>
      <Navbar items={topic} />
      <Container>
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
