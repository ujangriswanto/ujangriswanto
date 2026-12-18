import { Code2, LayoutTemplate, ShieldCheck } from "lucide-react";
import { services } from "../../data/portfolio.js";
import SectionHeading from "../SectionHeading.jsx";

const serviceIcons = {
  code: Code2,
  shield: ShieldCheck,
  layout: LayoutTemplate,
};

export default function Services() {
  return (
    <section className="content-section services-section" id="services" aria-labelledby="services-title">
      <div className="page-container">
        <SectionHeading
          id="services-title"
          eyebrow="04 / Services"
          title="Where I can contribute."
          description="A thoughtful mix of implementation, security awareness, and user-focused interface work."
        />
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <article className="service-card" key={service.title}>
                <div className="service-card-heading">
                  <Icon aria-hidden="true" size={23} strokeWidth={1.6} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
