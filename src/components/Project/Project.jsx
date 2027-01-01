import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { Globe, Github, ChevronRight, ArrowRight } from "lucide-react";
import projects from "./project.json";
import { generateProjectId } from "../../utils/projectUtils";
import { getThumbnailUrl } from "../../utils/thumbnailUtils";

const linkClass =
  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition";

// Screenshot on one side and the story on the other, swapping sides each row.
const ProjectRow = ({ project, flipped }) => {
  const detail = `/projects/${generateProjectId(project)}`;

  return (
    <m.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="grid gap-6 md:grid-cols-2 md:gap-12 items-center"
    >
      <Link
        to={detail}
        aria-label={`${project.title} details`}
        className={`block overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 ${
          flipped ? "md:order-2" : ""
        }`}
      >
        <img
          src={getThumbnailUrl(project)}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 hover:scale-105"
        />
      </Link>

      <div>
        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          <Link to={detail} className="hover:underline">{project.title}</Link>
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
          {project.problem || project.description}
        </p>
        {project.role && (
          <p className="leading-relaxed mb-4 text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-white">My part: </span>
            {project.role}
          </p>
        )}
        <ul className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="text-xs px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Link to={detail} className={linkClass}>
            Details <ArrowRight size={16} />
          </Link>
          {project.website && (
            <a href={project.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Globe size={16} /> Website
            </a>
          )}
          <a href={project.source} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Github size={16} /> Source
          </a>
        </div>
      </div>
    </m.article>
  );
};

const Project = () => (
  <section className="bg-white dark:bg-black text-zinc-900 dark:text-white px-6 md:px-24 py-20">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">My Projects</h2>
          <p className="text-zinc-600 dark:text-zinc-400">Selected work.</p>
        </div>
        <Link to="/projects" className={linkClass}>
          View All Projects <ChevronRight size={16} />
        </Link>
      </div>

      <div className="space-y-20">
        {/* The first four entries of project.json are featured. */}
        {projects.slice(0, 4).map((project, i) => (
          <ProjectRow key={generateProjectId(project)} project={project} flipped={i % 2 === 1} />
        ))}
      </div>
    </div>
  </section>
);

export default Project;
