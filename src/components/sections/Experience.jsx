import { ArrowUpRight, MapPin } from "lucide-react";
import { experience } from "../../data/portfolio.js";
import SectionHeading from "../SectionHeading.jsx";

export default function Experience() {
  return (
    <section
      className="content-section experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="page-container">
        <SectionHeading
          id="experience-title"
          eyebrow="02 / Experience"
          title="Experience grounded in public service."
          description="Roles and responsibilities across web development and information security."
        />
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={item.role}>
              <div className="experience-meta">
                <span className={item.current ? "current-role" : "role-period"}>
                  {item.current && <span aria-hidden="true" />}
                  {item.period}
                </span>
                <span className="experience-location">
                  <MapPin aria-hidden="true" size={14} />
                  {item.location}
                </span>
              </div>
              <div className="experience-detail">
                <div className="experience-title-row">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-organization">{item.organization}</p>
                  </div>
                  <ArrowUpRight className="experience-arrow" aria-hidden="true" size={20} />
                </div>
                <ul>
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
