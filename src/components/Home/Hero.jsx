import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FileText, ArrowDown } from "lucide-react";
import { m } from "framer-motion";
import CV from "../../assets/resume.pdf";
import profilePic from "../../assets/mehboob.webp";

const socials = [
  { label: "GitHub", icon: FaGithub, link: "https://github.com/meali029" },
  { label: "LinkedIn", icon: FaLinkedin, link: "https://linkedin.com/in/mehboob-ali2004" },
  { label: "Email", icon: FaEnvelope, link: "mailto:mehboobaliali150@gmail.com" },
];

const Hero = () => (
  <section className="bg-white dark:bg-black text-zinc-900 dark:text-white px-6 md:px-24">
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto min-h-[calc(100vh-6rem)] md:min-h-[34rem] py-12 flex flex-col-reverse md:flex-row items-start md:items-center justify-center md:justify-between gap-10"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400 mb-4">
          Software Engineer
        </p>
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
          Hi, I’m
          <br />
          Mehboob Ali
        </h1>
        <p className="text-2xl md:text-3xl font-bold tracking-tight leading-snug mb-8 max-w-xl">
          <span className="text-zinc-400 dark:text-zinc-500">AI can write code.</span>
          <br />
          I make it solve real problems.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-black text-white dark:bg-white dark:text-black hover:opacity-85 transition"
          >
            View Projects <ArrowDown size={18} />
          </a>
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            <FileText size={18} /> View Resume
          </a>
        </div>

        <div className="flex gap-3">
          {socials.map(({ label, icon: Icon, link }) => (
            <a
              key={label}
              href={link}
              aria-label={label}
              target={link.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <img
        src={profilePic}
        alt="Mehboob Ali"
        width={320}
        height={320}
        className="w-40 h-40 md:w-64 md:h-64 lg:w-80 lg:h-80 shrink-0 object-cover rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl"
      />
    </m.div>
  </section>
);

export default Hero;
