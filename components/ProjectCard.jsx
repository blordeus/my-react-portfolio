import Image from 'next/image';

export default function ProjectCard({ project }) {
  const { id, title, stack, summary, liveUrl, sourceUrl, noImage } = project;

  return (
    <article>
      {noImage ? (
        <div aria-hidden="true" className="grid aspect-8/5 place-items-center bg-slate p-6">
          <span className="font-serif text-4xl">{title}</span>
        </div>
      ) : (
        <Image
          src={`/projects/${id}.webp`}
          alt={`Screenshot of ${title}`}
          width={1200}
          height={750}
          sizes="(min-width: 640px) 50vw, 100vw"
          className="aspect-8/5 w-full object-cover object-top"
        />
      )}

      <h3 className="mt-5 text-2xl sm:text-3xl">{title}</h3>
      <p className="mt-2 text-olive-light">{stack.join(', ')}</p>
      {summary && <p className="mt-2 max-w-[60ch]">{summary}</p>}

      <p className="mt-3 flex flex-wrap gap-x-6 font-semibold">
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-2">
            View live<span className="sr-only">: {title} (opens in a new tab)</span>
          </a>
        )}
        {sourceUrl && (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-2">
            Source code<span className="sr-only">: {title} (opens in a new tab)</span>
          </a>
        )}
      </p>
    </article>
  );
}
