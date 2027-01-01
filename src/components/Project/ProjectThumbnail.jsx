import { useState } from "react";
import { Github } from "lucide-react";
import { isLiveProject } from "../../utils/projectUtils";
import { getThumbnailUrl } from "../../utils/thumbnailUtils";

const sizeClasses = {
  small: "w-[200px] h-[120px]",
  medium: "w-full h-[240px]",
  large: "w-full h-[480px] md:h-[600px]",
};

const ImagePreview = ({ project, src, size }) => {
  const [status, setStatus] = useState("loading");

  if (!src || status === "failed") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#24292e] to-[#2d3339] flex items-center justify-center">
        <Github size={size === "large" ? 120 : 80} className="text-white/40" />
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
      )}
      <img
        src={src}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
        className={`w-full h-full transition-opacity duration-300 ${
          // Repo cards have text at both edges, so show them uncropped.
          isLiveProject(project)
            ? "object-cover object-top"
            : "object-contain bg-white"
        } ${
          status === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("failed")}
      />
    </>
  );
};

const overlayClass =
  "absolute inset-0 z-30 flex items-center justify-center text-white font-semibold bg-black/60 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300";

/**
 * @param linkToProject  link to the website/repo. Leave it off when the
 *   thumbnail is already inside a link, because links can't be nested.
 */
const ProjectThumbnail = ({
  project,
  size = "medium",
  linkToProject = false,
}) => {
  const isLive = isLiveProject(project);

  return (
    <div
      className={`relative ${
        sizeClasses[size] || sizeClasses.medium
      } rounded-lg overflow-hidden shadow-lg group bg-zinc-900`}
    >
      <ImagePreview
        key={project.title}
        project={project}
        src={getThumbnailUrl(project)}
        size={size}
      />

      <span
        className={`absolute top-2 right-2 z-20 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg ${
          isLive ? "bg-green-600" : "bg-blue-600/90"
        }`}
      >
        {isLive ? "Live" : "Repository"}
      </span>

      {linkToProject ? (
        <a
          href={project.website || project.source}
          target="_blank"
          rel="noopener noreferrer"
          className={overlayClass}
        >
          {isLive ? "View Live Website →" : "View Repository →"}
        </a>
      ) : (
        <div aria-hidden="true" className={overlayClass}>
          View Details →
        </div>
      )}
    </div>
  );
};

export default ProjectThumbnail;
