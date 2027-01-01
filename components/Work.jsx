'use client';

import { useEffect, useRef, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { categories, projects } from '@/content/projects';
import { work } from '@/content/site';

const INITIAL_COUNT = 6;

export default function Work() {
  const [category, setCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const firstNewCard = useRef(null);

  const matches = projects.filter((project) => category === 'all' || project.category === category);
  const visible = showAll ? matches : matches.slice(0, INITIAL_COUNT);

  // After "Show all", move keyboard focus to the first project that appeared.
  useEffect(() => {
    if (showAll) firstNewCard.current?.focus();
  }, [showAll]);

  const selectCategory = (id) => {
    setCategory(id);
    setShowAll(false);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="wrap scroll-mt-6 pb-24">
      <h2 id="work-title" className="section-title">
        {work.title}
      </h2>

      <div role="group" aria-label="Filter projects" className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => selectCategory(id)}
            className="min-h-11 border-b-2 border-transparent text-olive-light hover:text-cream aria-pressed:border-cream aria-pressed:text-cream"
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="mt-4 text-olive-light">
        Showing {visible.length} of {matches.length} projects
      </p>

      <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {visible.map((project, index) => (
          <li
            key={project.id}
            ref={index === INITIAL_COUNT ? firstNewCard : null}
            tabIndex={index === INITIAL_COUNT ? -1 : undefined}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      {visible.length < matches.length && (
        <button type="button" onClick={() => setShowAll(true)} className="button mt-14 hover:bg-white/10">
          Show all {matches.length} projects
        </button>
      )}
    </section>
  );
}
