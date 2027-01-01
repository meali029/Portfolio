import React from "react";
import { m } from "framer-motion";
import { FileDown, Eye } from "lucide-react";
import CV from "../../assets/resume.pdf";
import skillGroups from "./skills";


const Resume = ({ darkMode }) => {
  return (
    <section
      className={`min-h-fit px-6 md:px-24 py-24 transition-all duration-500 ${
        darkMode ? "bg-black text-white" : "bg-white text-zinc-900"
      }`}
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Resume</h2>
        <p
          className={`text-base md:text-lg ${
            darkMode ? "text-zinc-300" : "text-zinc-600"
          }`}
        >
          A quick look at my experience, skills, and strengths.
        </p>
      </div>

      {/* Summary Box */}
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`max-w-4xl mx-auto p-8 rounded-2xl border shadow-md text-center mb-16 ${
          darkMode ? "bg-zinc-800 border-zinc-700" : "bg-white border-zinc-200"
        }`}
      >
        <p className="text-lg mb-6">
          I’m a Full Stack Software Engineer building enterprise web apps with{" "}
          <strong>C#</strong> and <strong>ASP.NET Core</strong>, and modern
          apps with the <strong>MERN stack</strong> and{" "}
          <strong>Next.js</strong>.
        </p>
        <p className="text-lg mb-6">
          From travel websites to LMS platforms, I love solving real-world
          problems through clean code, beautiful interfaces, and smooth user
          experiences.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 justify-center px-5 py-3 rounded-md text-sm font-medium transition ${
              darkMode
                ? "bg-white text-black hover:bg-zinc-200"
                : "bg-black text-white hover:opacity-90"
            }`}
          >
            <Eye size={18} /> View Resume
          </a>
          <a
            href={CV}
            download="Mehboob-Ali-Resume.pdf"
            className={`flex items-center gap-2 justify-center px-5 py-3 rounded-md text-sm font-medium transition ${
              darkMode
                ? "bg-white text-black hover:bg-zinc-200"
                : "bg-black text-white hover:opacity-90"
            }`}
          >
            <FileDown size={18} /> Download Resume
          </a>
        </div>
      </m.div>

      {/* Skills Section */}
      <div className="text-center mb-8">
        <h3 className="text-3xl md:text-4xl font-semibold mb-4">Skills</h3>
        <p
          className={`text-base ${
            darkMode ? "text-zinc-400" : "text-zinc-700"
          }`}
        >
          Technologies & tools I work with:
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className={`p-6 rounded-xl border shadow-md ${
              darkMode
                ? "bg-zinc-800 border-zinc-700"
                : "bg-white border-zinc-200"
            }`}
          >
            <h4 className="text-lg font-semibold mb-4">{group.title}</h4>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium ${
                    darkMode
                      ? "bg-zinc-900 border-zinc-700"
                      : "bg-zinc-50 border-zinc-200"
                  }`}
                >
                  {Icon && <Icon aria-hidden="true" className={color} />}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Resume;
