import { useState } from "react";
import { categoryName } from "../../data/studio-content";
import Arrow from "./Arrow";
import StudioImage from "./StudioImage";

export default function ProjectCard({ project }) {
  const [failed, setFailed] = useState(false);
  const hasImage = !!project.image && !failed;
  const Visual = project.url ? "a" : "div";
  const visualProps = project.url ? { href: project.url, target: "_blank", rel: "noopener noreferrer", "aria-label": `View ${project.title} live (opens in a new tab)` } : {};
  return <article className="project">
    <Visual className={hasImage ? "project-visual" : "project-visual missing-visual"} {...visualProps}>
      {hasImage ? <StudioImage src={project.image} loading="lazy" alt={`Screenshot of ${project.title}`} width="1400" height="875" onError={() => setFailed(true)} /> :
        <div className="image-unavailable"><span>{categoryName(project.category)}</span><strong>{project.title}</strong><small>Screenshot unavailable</small></div>}
      {project.url && <span className="project-arrow"><Arrow diagonal /></span>}
    </Visual>
    <div className="project-info">
      <div className="project-title-row">
        <h3>{project.title}</h3>
        <span className="category">{categoryName(project.category)}</span>
      </div>
      <p className="tech">{project.description.split("|").map((s) => s.trim()).join(" · ")}</p>
      {project.results && <p className="project-result">{project.results}</p>}
      <div className="project-links">
        {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">View live <Arrow diagonal /></a>}
        {project.showSource && project.source && <a href={project.source} target="_blank" rel="noopener noreferrer">Source code <Arrow diagonal /></a>}
      </div>
    </div>
  </article>;
}
