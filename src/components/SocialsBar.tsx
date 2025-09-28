import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import { icons } from "../data";
import { useRef, useState, type MouseEvent } from "react";

export default function SocialsBar() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <motion.div
        className="fixed top-1/2 -translate-y-1/2 left-16 w-28 h-80 hidden xl:flex justify-center items-center p-5 z-10"
        animate={{ padding: isHovered ? "0px" : "20px" }}
        transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 40 }}
      >
        <motion.div
          className=" border border-neutral-400 rounded-2xl flex flex-col items-center justify-center gap-6 size-full bg-white"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {icons.map((item, index) => (
            <StickyIcon
              key={`${index}-${item.name}`}
              name={item.name}
              icon={item.icon}
              link={item.link}
            />
          ))}
        </motion.div>
      </motion.div>
      <div className="fixed z-30 border-t border-neutral-300 rounded-t-2xl bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:right-auto md:bottom-2 md:rounded-2xl md:shadow-sm md:px-3 xl:hidden bg-white flex justify-center items-center gap-6 py-2 shadow-neutral-400 shadow-lg">
        {icons.map((item, index) => (
          <Icon key={`${index}-${item.name}`} name={item.name} icon={item.icon} link={item.link} />
        ))}
      </div>
    </>
  );
}

interface IconProps {
  name: string;
  icon: {
    dark: string;
    light: string;
  };
  link: string;
}
function Icon({ icon, link }: IconProps) {
  return (
    <a href={link} target="_blank" className="px-5 py-3 rounded-xl origin-center relative">
      <img src={icon.light} className="size-6 relative z-20" />
    </a>
  );
}

function StickyIcon({ icon, link }: IconProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLAnchorElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(x, springConfig);
  const cursorY = useSpring(y, springConfig);

  const scale = useTransform(cursorY, [-100, 100], [1.3, 1.3]);

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    if (!containerRef.current || !isHovered) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    const maxDistance = 70; // 50px radius around the container
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < maxDistance) {
      x.set(distanceX * 0.6); // scale down follow intensity
      y.set(distanceY * 0.6);
    } else {
      x.set(0);
      y.set(0);
    }
  }

  function handleMouseLeave() {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={containerRef}
      href={link}
      target="_blank"
      className="p-2 rounded-xl origin-center relative bg-transparent"
      style={{
        x: cursorX,
        y: cursorY,
        scale: isHovered ? scale : 1,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={handleMouseLeave}
      onMouseMove={handleMouseMove}
      animate={
        {
          // backgroundColor: isHovered ? "oklch(14.5% 0 0)" : "white",
        }
      }
      transition={{
        // backgroundColor: { duration: 1, ease: "easeInOut" },
        // scale: { type: "spring", stiffness: 400, damping: 20 },
        scale: { duration: 1, ease: "easeIn" },
      }}
    >
      <img src={isHovered ? icon.dark : icon.light} className="size-6 relative z-20" />
      <motion.div
        className="absolute size-full top-0 left-0 z-10 bg-neutral-900 rounded-xl origin-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.2 : 0.5,
        }}
        transition={{ duration: 0.15 }}
      ></motion.div>
    </motion.a>
  );
}
