import { useRef, useState } from "react";
import { skills, skillsImages } from "../data";
import { motion, useScroll, useTransform } from "motion/react";

export default function Tech() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hoveredOverIndex, setHoveredOverIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const currentIndex = useTransform(scrollYProgress, [0, 1], [0, skills.length - 1]);

  useState(() => {
    return currentIndex.on("change", (latest: number) => {
      setHoveredOverIndex(Math.round(latest));
    });
  });

  return (
    <div className="space-y-5 mt-10" ref={sectionRef}>
      <h2 className="font-medium md:text-4xl text-3xl">Main Tech</h2>
      <div className="relative">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`md:text-3xl text-2xl md:py-3 py-2 transition-all hover:cursor-default ${
              index == hoveredOverIndex ? "text-black" : "text-neutral-500"
            }`}
            onMouseEnter={() => setHoveredOverIndex(index)}
          >
            {skill}
          </div>
        ))}
        <motion.img
          className="absolute left-[50%] -translate-x-1/2 -translate-y-[35%] w-40 md:w-52 object-cover select-none unselectable"
          src={hoveredOverIndex ? skillsImages[hoveredOverIndex] : skillsImages[0]}
          animate={{
            top: `${((hoveredOverIndex ?? 0) / skillsImages.length) * 100}%`,
          }}
          transition={{ type: "tween", duration: 0.2 }}
        />
      </div>
    </div>
  );
}
