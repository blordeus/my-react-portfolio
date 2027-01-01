import { aboutContent, socials } from "../../data/studio-content";
import Arrow from "./Arrow";
import StudioImage from "./StudioImage";

export default function About() {
  return <section id="studio" className="section studio shell" aria-labelledby="studio-title">
    <div className="studio-title">
      <h2 id="studio-title">I turn stories<br className="desktop-break" /> into digital<br className="desktop-break" /> experiences<span className="period">.</span></h2>
      {aboutContent[3] && <p className="studio-location">{aboutContent[3].replace(". ", ".\n")}</p>}
    </div>
    <div className="studio-info">
      {aboutContent.slice(0, 3).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <div className="studio-image"><StudioImage src="/assets/material.webp" loading="lazy" alt="Abstract close-up of layered paper stock" width="1100" height="825" /></div>
      <div className="social-links" aria-label="Professional and social links">{socials.slice(0, 4).map((s) => <a key={s.label} href={s.url} target={s.url.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">{s.label} <Arrow diagonal /></a>)}</div>
    </div>
  </section>;
}
