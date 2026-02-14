import { useEffect, useState } from "react";
import AOS from "aos";

import Navbar from "./components/Layout/Sidebar/Sidebar.jsx";
import Hero from "./components/Sections/Hero/Hero.jsx";
import About from "./components/Sections/About/About.jsx";
import Projects from "./components/Sections/Projects/Projects.jsx";
import Contact from "./components/Sections/Contact/Contact.jsx";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className={dark ? "bg-dark text-light" : "bg-light text-dark"}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
