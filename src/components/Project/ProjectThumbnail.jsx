import { useEffect, useRef, useState } from "react";
import { Github, Globe } from "lucide-react";
import { isLiveProject } from "../../utils/projectUtils";
import { getThumbnailUrl } from "../../utils/thumbnailUtils";

const PREVIEW_TIMEOUT_MS = 12000;

const sizeClasses = {
  small: "w-[200px] h-[120px]",
  medium: "w-full h-[240px]",
  large: "w-full h-[480px] md:h-[600px]",
};

// The site is rendered larger than the box, then scaled down to fit it.
const previewScales = { small: 0.25, medium: 1 / 3, large: 0.5 };

const LoadingPlaceholder = ({ icon: Icon, text }) => (
  <div className="absolute inset-0 bg-zinc-800 animate-pulse flex flex-col items-center justify-center z-10">
    <Icon size={40} className="text-zinc-600" />
    <p className="text-zinc-500 text-sm mt-2">{text}</p>
  </div>
);

/**
 * Embedded preview of a live website. The iframe is only created once the
 * thumbnail is near the viewport, because each one loads a whole website.
 *
 * Browsers don't report iframe failures, so a site that hasn't loaded in time
 * gets a fallback. A site that forbids embedding can't be detected at all:
 * give it a "thumbnail" in project.json instead.
 */
const LivePreview = ({ project, size, enabled }) => {
  const containerRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!enabled || started) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setStarted(true),
      { rootMargin: "100px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [enabled, started]);

  useEffect(() => {
    if (!started || status !== "loading") return;
    const timeout = setTimeout(() => setStatus("failed"), PREVIEW_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [started, status]);

  const scale = previewScales[size] || previewScales.medium;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {status === "loading" && (
        <LoadingPlaceholder icon={Globe} text="Loading live preview..." />
      )}
      {status === "failed" && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 flex flex-col items-center justify-center text-center p-4 z-10">
          <Globe size={60} className="text-white/70 mb-3" />
          <p className="text-white/90 text-sm font-medium mb-1">{project.title}</p>
          <p className="text-white/70 text-xs">Live Website</p>
        </div>
      )}
      {started && (
        <iframe
          src={project.website}
          title={`${project.title} live preview`}
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setStatus("loaded")}
          className={`absolute top-0 left-0 border-0 pointer-events-none origin-top-left transition-opacity duration-300 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
          style={{
            transform: `scale(${scale})`,
            width: `${100 / scale}%`,
            height: `${100 / scale}%`,
          }}
        />
      )}
    </div>
  );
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
        <LoadingPlaceholder icon={Github} text="Loading preview..." />
      )}
      <img
        src={src}
        alt={`${project.title} preview`}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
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
 * @param loadPreview  set to false to hold back a live preview
 * @param linkToProject  link to the website/repo. Leave it off when the
 *   thumbnail is already inside a link, because links can't be nested.
 */
const ProjectThumbnail = ({
  project,
  size = "medium",
  loadPreview = true,
  linkToProject = false,
}) => {
  const isLive = isLiveProject(project);

  return (
    <div
      className={`relative ${
        sizeClasses[size] || sizeClasses.medium
      } rounded-lg overflow-hidden shadow-lg group bg-zinc-900`}
    >
      {isLive && !project.thumbnail ? (
        <LivePreview
          key={project.website}
          project={project}
          size={size}
          enabled={loadPreview}
        />
      ) : (
        <ImagePreview
          key={project.source}
          project={project}
          src={getThumbnailUrl(project)}
          size={size}
        />
      )}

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
