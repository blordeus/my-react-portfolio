import { useState } from "react";
import { categories, projects } from "../../data/studio-content";
import ProjectCard from "./ProjectCard";
import Arrow from "./Arrow";
import StudioIcon from "./StudioIcon";

export default function SelectedWork() {
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(6);
  const matching = projects.filter((p) => filter === "all" || p.category === filter);
  const displayed = matching.slice(0, limit);
  return <section id="work" className="work section shell" aria-labelledby="work-title">
    <div className="section-heading">
      <p className="eyebrow">Web development</p>
      <h2 id="work-title">Selected work<span className="period">.</span></h2>
    </div>
    <div className="filter-bar">
      <div className="work-filters" role="group" aria-label="Filter work by category">
        {categories.map((item) => <button type="button" key={item.id} className={item.id === filter ? "filter selected" : "filter"} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setLimit(6); }}>{item.name}</button>)}
      </div>
      <span className="results-count" aria-live="polite">Showing {displayed.length} of {matching.length} projects</span>
    </div>
    {matching.length === 0 && <p className="project-empty" role="status">No projects in this category yet.</p>}
    <div className="project-grid">
      {displayed.map((project) => <ProjectCard key={project.id} project={project} />)}
    </div>
    {matching.length > limit && <div className="work-more"><button type="button" onClick={() => setLimit((n) => n + 6)}>Show more projects <StudioIcon name="plus" className="more-symbol" /></button></div>}
    <p className="work-end"><a href="https://github.com/blordeus" target="_blank" rel="noopener noreferrer">Explore GitHub <Arrow diagonal /></a></p>
  </section>;
}
