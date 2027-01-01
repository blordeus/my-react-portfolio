import { name, discipline, heroCopy } from "../../data/studio-content";
import Arrow from "./Arrow";
import StudioImage from "./StudioImage";

export default function Hero() {
  return <section className="hero shell" id="top" aria-labelledby="hero-title">
    <div className="hero-heading">
      <div>
        <h1 id="hero-title">{name.split(" ")[0]}<br />{name.split(" ").slice(1).join(" ")}<span className="hero-dot">.</span></h1>
        <p className="hero-discipline">{discipline}</p>
      </div>
      <div className="hero-copy">
        <p>{heroCopy}</p>
        <div className="hero-links">
          <a href="#work" className="hero-cta">View work <Arrow /></a>
          <a href="#contact" className="hero-contact">Let&apos;s talk <Arrow diagonal /></a>
        </div>
      </div>
    </div>
    <div className="hero-image">
      <StudioImage src="/assets/hero.webp" alt="Editorial still life of photography and design tools on a creative worktable" width="1800" height="1013" loading="eager" />
    </div>
  </section>;
}
