import { motion } from "motion/react";
import { useState } from "react";

export default function Info() {
  const [isHovered, setIsHovered] = useState(false);

  function handleDownload() {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Emine-Boukhris-Resume.pdf";
    link.click();
  }

  return (
    <div className="md:mt-12 mt-10">
      <h2 className="font-medium md:text-4xl text-3xl mb-2">Contact Info</h2>
      <div className="flex flex-col md:flex-row gap-2 justify-between">
        <div>
          <h6 className="text-xl font-semibold">Email :</h6>
          <p className="text-xl">boukhrisamine210@gmail.com</p>
        </div>
        <div>
          <h6 className="text-xl font-semibold">Whatsapp :</h6>
          <p className="text-xl">+33 6 31 24 01 25</p>
        </div>
        <motion.div
          className="relative"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          <motion.button
            className="absolute size-full top-0 left-0 bg-blue-700 text-white flex justify-center items-center text-xl rounded-xl cursor-pointer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: isHovered ? 1.2 : 0.2,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{
              opacity: { duration: 0.15 },
              scale: { duration: 0.2, type: "spring", stiffness: 400, damping: 20 },
            }}
            whileTap={{
              scale: 1,
            }}
            onClick={handleDownload}
          >
            Download
          </motion.button>
          <h6 className="text-xl font-semibold">Resume :</h6>
          <p className="text-xl" onClick={handleDownload}>
            Click to download
          </p>
        </motion.div>
      </div>
    </div>
  );
}
