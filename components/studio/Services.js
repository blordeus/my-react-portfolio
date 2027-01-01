import { services } from "../../data/studio-content";
import StudioIcon from "./StudioIcon";

export default function Services() {
  return <section id="services" className="section services shell" aria-labelledby="services-title">
    <h2 id="services-title">What I do<span className="period">.</span></h2>
    <div className="service-list">
      {services.map((service) => <article className="service-row" key={service.title}>
        <StudioIcon name={service.icon} className="service-icon" />
        <h3>{service.title}</h3>
        <div className="service-description">
          <p>{service.description}</p>
          <p className="service-tools">{(service.tools || []).join(" · ")}</p>
        </div>
      </article>)}
    </div>
  </section>;
}
