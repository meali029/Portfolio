import React from "react";
import { m } from "framer-motion";
import { Linkedin } from "lucide-react";

const Contact = ({ darkMode }) => {
  return (
    <section>
      <div
        className={`min-h-[350px] px-6 md:px-24 pt-12 pb-24 transition-all duration-500 ${
          darkMode ? "bg-black text-white" : "bg-white text-zinc-800"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <m.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Let’s Connect!
          </m.h2>

          <m.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: 0.2,
            }}
            className={`mb-12 text-lg ${
              darkMode ? "text-zinc-400" : "text-zinc-600"
            }`}
          >
            Got a project, collaboration idea, or just wanna chat about tech? Hit
            me up on LinkedIn.
          </m.p>

          {/* LinkedIn Button with Seamless Shining Effect */}
          <a
            href="https://www.linkedin.com/in/mehboob-ali2004/"
            target="_blank"
            rel="noopener noreferrer"
            className={`relative inline-flex items-center gap-3 px-6 py-3 rounded-full shadow-lg overflow-hidden transition duration-200 text-white ${
              darkMode ? "bg-blue-600 hover:bg-blue-500" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            <Linkedin size={24} />
            Connect on LinkedIn

            {/* Shining Effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
