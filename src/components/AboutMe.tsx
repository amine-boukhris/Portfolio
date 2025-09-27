import type { RefObject } from "react";
import reactLogo from "../assets/react.png";
import stars from "../assets/stars.png";
import { motion } from "motion/react";

interface Props {
  sectionEducation: RefObject<HTMLDivElement | null>;
  sectionProjects: RefObject<HTMLDivElement | null>;
}

export default function AboutMe({ sectionEducation, sectionProjects }: Props) {
  return (
    <div className="grid grid-cols-4 gap-5 mt-10">
      <div className="col-span-3 space-y-5">
        <h2 className="font-medium text-4xl">About me</h2>
        <div className="text-2xl space-y-5 relative">
          <p>
            I’ve been coding for 4 years. It started with curiosity, <br /> turned into a hobby, and
            ended up as my career choice.
          </p>
          <p>
            I focused on React.js as my main framework, and spent countless hours digging through
            its nuances.
          </p>
          <p>And now’s the time to show off what I’ve learnt.</p>
          <img
            src={reactLogo}
            alt="React logo"
            className="absolute -right-12 -bottom-28 size-48 animate-spin"
            style={{
              animationDuration: "8s",
            }}
          />
          <motion.img
            src={stars}
            alt="Stars"
            className="absolute -top-16 w-40 -left-44"
            animate={{ top: [-60, 0, -60] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <button
          className="rounded-2xl bg-neutral-950 text-neutral-50 text-2xl py-5 hover:scale-105 transition-all"
          onClick={() => scrollTo({ top: 0, left: 0, behavior: "smooth" })}
        >
          Home
        </button>
        <button
          className="rounded-2xl bg-neutral-50 border border-neutral-200 text-neutral-400 text-2xl py-5 hover:bg-neutral-800 hover:text-neutral-100 hover:scale-105 transition-all"
          onClick={() => sectionEducation.current?.scrollIntoView({ behavior: "smooth" })}
        >
          Education
        </button>
        <button
          className="rounded-2xl bg-neutral-50 border border-neutral-200 text-neutral-400 text-2xl py-5 hover:bg-neutral-800 hover:text-neutral-100 hover:scale-105 transition-all"
          onClick={() => sectionProjects.current?.scrollIntoView({ behavior: "smooth" })}
        >
          Projects
        </button>
      </div>
    </div>
  );
}
