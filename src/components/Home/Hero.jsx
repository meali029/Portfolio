import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import CV from "../../assets/resume.pdf";

const typingTexts = [
  "Full Stack Developer",
  "MERN Stack Enthusiast",
  "Crafting Clean Web Experiences",
];

const Hero = ({ darkMode }) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  // Typewriter Effect
  useEffect(() => {
    if (index === typingTexts.length) return;

    if (subIndex === typingTexts[index].length + 1 && !reverse) {
      const pause = setTimeout(() => setReverse(true), 1000);
      return () => clearTimeout(pause);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % typingTexts.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
        setText(typingTexts[index].substring(0, subIndex));
      },
      reverse ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  // Blinking Cursor
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);
  return (
    <section
      className={`relative  h-[46rem] md:h-[30rem] pt-5 md:pt-0 md:pb-0 flex flex-col justify-center items-center text-center px-6 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-b from-zinc-900 via-zinc-800 to-black text-white"
          : "bg-white text-black"
      }`}
    >
      {/* Social Icons */}
      <div className="mt-10 order-2 md:fixed md:left-8 flex md:flex-col gap-10 md:gap-6 z-20 relative">
        {/* Animated Background Blob */}
        <motion.div
          initial={{ opacity: 0.4, scale: 0.8 }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          className={`absolute md:-z-10 w-[280px] h-[120px] md:w-[120px] md:h-[240px] blur-2xl rounded-full ${
            darkMode ? "bg-white" : "bg-black"
          }`}
          style={{ top: "-40px", left: "-40px" }}
        />

        {[
          { label: "GitHub", icon: FaGithub, link: "https://github.com/meali029" },
          { label: "LinkedIn", icon: FaLinkedin, link: "https://linkedin.com/in/mehboob-ali2004" },
          { label: "Email", icon: FaEnvelope, link: "mailto:mehboobaliali150@gmail.com" },
        ].map(({ label, icon: Icon, link }, idx) => (
          <a
            key={idx}
            href={link}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-current hover:bg-opacity-10 transition-all duration-300 hover:scale-110 shadow-md backdrop-blur-sm"
          >
            <Icon size={20} />
          </a>
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        className="flex flex-col justify-center items-center  md:mt-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight ">
          Hi, I’m Mehboob Ali
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg md:text-xl max-w-2xl mb-8 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {text}
          <span className="ml-1">{blink ? "|" : " "}</span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          {/* View Projects */}
          <a
            href="#projects"
            className={`px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-md ${
              darkMode
                ? "bg-white text-black border border-white hover:bg-zinc-100"
                : "bg-black text-white border border-black hover:bg-zinc-800"
            }`}
          >
            View Projects
          </a>

          {/* Contact Me */}
          <a
            href="#contact"
            className={`px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-md ${
              darkMode
                ? "border border-white text-white hover:bg-white hover:text-black"
                : "border border-black text-black hover:bg-black hover:text-white"
            }`}
          >
            Contact Me
          </a>

          {/* Resume */}
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-6 py-3 flex items-center justify-center gap-2 rounded-full transition-all duration-300 hover:scale-105 shadow-md ${
              darkMode
                ? "border border-white text-white hover:bg-white hover:text-black"
                : "border border-black text-black hover:bg-black hover:text-white"
            }`}
          >
            <FaDownload size={18} />
            View Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
