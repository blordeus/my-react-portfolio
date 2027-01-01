import { services } from '@/content/site';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-cream pt-8 pb-20 text-graphite sm:pb-28"
    >
      <div className="wrap">
        <h2 id="services-title" className="section-title">
          {services.title}
        </h2>
        <ul className="mt-8">
          {services.items.map(({ title, text, tools }) => (
            <li
              key={title}
              className="grid gap-3 border-t border-graphite/30 py-7 md:grid-cols-2 md:gap-12"
            >
              <h3 className="text-2xl sm:text-3xl">{title}</h3>
              <div className="max-w-[60ch]">
                <p className="text-lg">{text}</p>
                <p className="mt-2 text-slate">{tools.join(', ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
