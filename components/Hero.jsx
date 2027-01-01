import { hero } from '@/content/site';

export default function Hero() {
  return (
    <section className="wrap pt-12 pb-20 sm:pt-20 sm:pb-28">
      <h1 className="max-w-[14ch] text-[clamp(2.9rem,9.5vw,8rem)] leading-[0.98]">{hero.headline}</h1>

      <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 md:items-end">
        <div className="max-w-[46ch] text-lg sm:text-xl">
          <p>{hero.intro}</p>
          <p className="mt-3 text-olive-light">{hero.availability}</p>
        </div>

        <div className="flex flex-wrap gap-4 md:justify-end">
          <a href="#work" className="button border-cream bg-cream text-graphite hover:border-white hover:bg-white">
            View work
          </a>
          <a href="#contact" className="button hover:bg-white/10">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
