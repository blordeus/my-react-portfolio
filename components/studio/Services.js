import { services } from "../../data/studio-content";
import StudioImage from "./StudioImage";

export default function Services() {
  return <section id="services" className="section services shell" aria-labelledby="services-title">
    <h2 id="services-title">What I do<span className="period">.</span></h2>
    <div className="service-list">
      {services.map((service) => <article className="service-row" key={service.title}>
        {service.icon ? <StudioImage className="service-icon" src={service.icon} alt="" loading="lazy" width="64" height="64" /> : <span aria-hidden="true" className="service-icon" />}
        <h3>{service.title}</h3>
        <div className="service-description">
          <p>{service.description}</p>
          <p className="service-tools">{(service.tools || []).join(" · ")}</p>
        </div>
      </article>)}
    </div>
  </section>;
}
