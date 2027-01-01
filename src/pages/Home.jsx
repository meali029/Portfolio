import Hero from "../components/Home/Hero";
import About from "../components/About/About";
import Project from "../components/Project/Project";
import Resume from "../components/Resume/Resume";
import Experience from "../components/Experience/Experience";
import Contact from "../components/Contact/Contact";
import { useDarkMode } from "../context/DarkModeContext";

const Home = () => {
  const { darkMode } = useDarkMode();

  return (
    <main
      className={`pt-24 transition-colors duration-500 ${
        darkMode ? "bg-zinc-900" : "bg-white"
      }`}
    >
      <div id="home">
        <Hero darkMode={darkMode} />
      </div>

      <div id="about">
        <About darkMode={darkMode} />
      </div>

      <div id="projects">
        <Project darkMode={darkMode} />
      </div>

      <div id="resume">
        <Resume darkMode={darkMode} />
      </div>

      <div id="experience">
        <Experience darkMode={darkMode} />
      </div>

      <div id="contact">
        <Contact darkMode={darkMode} />
      </div>
    </main>
  );
};

export default Home;

