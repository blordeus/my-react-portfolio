import { behanceUrl } from "../../data/studio-content";
import Arrow from "./Arrow";
import StudioImage from "./StudioImage";

export default function CreativeWork() {
  return <section className="creative-section section shell" id="creative" aria-labelledby="creative-title">
    <div className="creative-image">
      <StudioImage src="/assets/creative.webp" alt="Illustrative studio mood photograph of photographic contact sheets and design materials" loading="lazy" width="1100" height="825" />
    </div>
    <div className="creative-info">
      <p className="eyebrow">Creative work</p>
      <h2 id="creative-title">Marketing &amp;<br />social media<span className="period">.</span></h2>
      <p>Social campaigns, brand systems, and design work. View the full creative portfolio on Behance.</p>
      <a className="behance-link" href={behanceUrl} target="_blank" rel="noopener noreferrer">View on Behance <Arrow diagonal /></a>
    </div>
  </section>;
}
