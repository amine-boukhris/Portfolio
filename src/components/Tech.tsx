import { useState } from "react";
import { skills, skillsImages } from "../data";
import { motion } from "motion/react";


export default function Tech() {
  const [hoveredOverIndex, setHoveredOverIndex] = useState<number | null>(null);

  return (
    <div className="space-y-5 mt-10">
      <h2 className="font-medium text-4xl">Main Tech</h2>
      <div className="relative">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`text-3xl py-3 transition-all hover:cursor-default ${
              index == hoveredOverIndex ? "text-black" : "text-neutral-500"
            }`}
            onMouseEnter={() => setHoveredOverIndex(index)}
          >
            {skill}
          </div>
        ))}
        <motion.img
          className="absolute left-[50%] -translate-x-1/2 -translate-y-[35%] w-52 object-cover select-none unselectable"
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
