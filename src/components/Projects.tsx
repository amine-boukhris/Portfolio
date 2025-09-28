import type { Ref } from "react";
import { projects } from "../data";
import { motion } from "motion/react";

interface Props {
  ref: Ref<HTMLDivElement>;
}
export default function Projects({ ref }: Props) {
  return (
    <div ref={ref} className="mt-10 space-y-5">
      <h2 className="font-medium md:text-4xl text-3xl">My Work</h2>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        {projects.map((project, index) => (
          <div
            className="border border-neutral-200 rounded-2xl"
            key={`project-${index}-${project.title}`}
          >
            <div className="rounded-2xl aspect-video relative">
              <motion.div
                className="absolute bg-neutral-200 size-full rounded-t-2xl origin-bottom"
                initial={{ scaleY: 1 }}
                whileInView={{ scaleY: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                viewport={{ once: true, margin: "-100px" }}
              />
              <img
                src={project.img}
                alt="Project"
                className="rounded-t-2xl aspect-video object-cover"
              />
            </div>
            <motion.div
              className="px-8 py-6 border-t border-neutral-200"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-20px" }}
            >
              <h3 className="md:text-2xl text-xl font-medium">{project.title}</h3>
              <p className="md:text-xl text-lg text-neutral-600 line-clamp-3">
                {project.description}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
