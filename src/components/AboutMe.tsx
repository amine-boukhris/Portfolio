import { useEffect, useRef, useState, type RefObject } from "react";
import reactLogo from "../assets/react.png";
import stars from "../assets/stars.png";
import { motion, useAnimation } from "motion/react";

interface Props {
  sectionEducation: RefObject<HTMLDivElement | null>;
  sectionProjects: RefObject<HTMLDivElement | null>;
}

export default function AboutMe({ sectionEducation, sectionProjects }: Props) {
  const controls = useAnimation();
  const [isSpinningFast, setIsSpinningFast] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    controls.start({
      rotate: 360,
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      },
    });
  }, []);

  function playSpinSound() {
    if (audioRef.current) {
      audioRef.current.currentTime = 0.1;
      audioRef.current.play().catch((error) => {
        console.error("Auto-play might be blocked.");
        console.error(error);
      });
    }
  }

  async function handleLogoClick() {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount >= 1 && !isSpinningFast) {
      setIsSpinningFast(true);
      playSpinSound();

      await controls.start({
        rotate: 1080,
        scale: 1.2,
        transition: {
          rotate: {
            duration: 3,
            ease: "easeInOut",
            repeat: 0,
          },
          scale: {
            duration: 0.2,
          },
        },
      });

      await controls.start({
        rotate: 0,
        scale: 1,
        transition: {
          rotate: {
            duration: 0.5,
            ease: "easeOut",
          },
          scale: {
            duration: 0.3,
          },
        },
      });

      controls.start({
        rotate: 360,
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        },
      });

      setIsSpinningFast(false);
      setClickCount(0);
    }
  }

  return (
    <div className="grid grid-cols-4 gap-5 mt-10">
      <div className="md:col-span-3 col-span-4 space-y-5">
        <h2 className="font-medium md:text-4xl text-3xl">About me</h2>
        <div className="md:text-2xl text-xl space-y-5 relative">
          <p>
            I’ve been coding for 4 years. It started with curiosity, <br /> turned into a hobby, and
            ended up as my career choice.
          </p>
          <p>
            I focused on React.js as my main framework, and spent countless hours digging through
            its nuances.
          </p>
          <p>And now’s the time to show off what I’ve learnt.</p>
          <div
            className="absolute md:-right-12 md:-bottom-28 -top-48
           -right-24 size-48"
          >
            <motion.img
              src={reactLogo}
              alt="React logo"
              animate={controls}
              // animate={{ rotate: ["0deg", "360deg"] }}
              // transition={{
              //   duration: 4,
              //   repeat: Infinity,
              //   repeatType: "loop",
              //   ease: "linear",
              // }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full size-8 cursor-pointer"
              onClick={handleLogoClick}
            ></div>
          </div>
          <motion.img
            src={stars}
            alt="Stars"
            className="absolute -top-16 w-40 -left-44 hidden md:block"
            animate={{ top: [-60, 0, -60] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          />
        </div>
      </div>
      <div className="flex-col gap-4 hidden md:flex">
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
      <audio ref={audioRef} preload="auto">
        <source src="/bell-audio.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}
