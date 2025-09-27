import flower from "../assets/flower.png";
import { motion, type Variants } from "motion/react";

export default function Greeting() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const characterVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateY: 90,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 0.4,
      },
    },
  };
  return (
    <div className="grid grid-cols-4 gap-5 relative mt-16">
      <motion.h1
        className="font-bold text-8xl col-span-3 flex justify-baseline items-center z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once: true}}
      >
        {"Hi, I'm Émine".split("").map((char, index) => (
          <motion.span
            key={`greeting-letter-${index}`}
            variants={characterVariants}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.h1>
      <motion.span
        className="-rotate-3 text-[160px] origin-bottom-right unselectable"
        animate={{ rotate: ["-3deg", "6deg", "-3deg"] }}
        transition={{
          rotate: { duration: 1, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.25 },
        }}
        whileHover={{ scale: 1.1 }}
      >
        👋
      </motion.span>
      <img
        src={flower}
        alt="flower"
        className="absolute w-40 -left-24 -top-6 animate-spin unselectable"
        style={{
          animationDuration: "12s",
        }}
      />
    </div>
  );
}
