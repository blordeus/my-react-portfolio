import { about } from '@/content/site';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-cream pt-20 pb-16 text-graphite sm:pt-28 sm:pb-20"
    >
      <div className="wrap grid gap-8 md:grid-cols-2 md:gap-12">
        <h2 id="about-title" className="section-title">
          {about.title}
        </h2>
        <div className="max-w-[60ch] space-y-5 text-lg">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
