import { useEffect, useRef } from "react";
import Lenis from "lenis";

import Greeting from "./components/Greeting";
import Bio from "./components/Bio";
import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Tech from "./components/Tech";

import SocialsBar from "./components/SocialsBar";
import ContactMe from "./components/ContactMe";
import Info from "./components/Info";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  const sectionEducation = useRef<HTMLDivElement | null>(null);
  const sectionProjects = useRef<HTMLDivElement | null>(null);

  // @ts-ignore
  function handleClickEducation() {
    return null;
  }

  return (
    <div className="bg-white px-6 overflow-hidden">
      <main className="max-w-[970px] mx-auto pb-36 relative">
        <SocialsBar />
        <Greeting />
        <Bio />
        <AboutMe sectionEducation={sectionEducation} sectionProjects={sectionProjects} />
        <Info />
        <Education ref={sectionEducation} />
        <Projects ref={sectionProjects} />
        <Tech />
        <ContactMe />
      </main>
    </div>
  );
}
