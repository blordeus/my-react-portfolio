import { creativeWork } from '@/content/site';

export default function CreativeWork() {
  return (
    <section aria-labelledby="creative-title" className="bg-pine py-16 sm:py-20">
      <div className="wrap grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <h2 id="creative-title" className="section-title">
            {creativeWork.title}
          </h2>
          <p className="mt-5 max-w-[50ch] text-lg">{creativeWork.text}</p>
        </div>
        <p className="md:text-right">
          <a
            href={creativeWork.href}
            target="_blank"
            rel="noopener noreferrer"
            className="button border-cream bg-cream text-graphite hover:border-white hover:bg-white"
          >
            {creativeWork.linkLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}
