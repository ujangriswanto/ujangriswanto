import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/portfolio.js";
import SectionHeading from "../SectionHeading.jsx";

export default function About() {
  return (
    <section className="content-section page-container" id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        eyebrow="01 / About"
        title="A developer’s perspective on security."
        description="My work brings together software development, application security, and practical security operations."
      />
      <div className="about-layout">
        <div className="about-copy">
          <p>
            I started in web development and continue to value software that is
            useful, well-structured, and considerate of the people who use it.
            That foundation now informs my focus on identifying application
            risks and supporting safer digital services.
          </p>
          <p>
            In a public-sector environment, I have contributed to website
            monitoring, security testing, incident analysis, and information
            security documentation. I approach this work with care for the
            systems and people it affects.
          </p>
          <a className="text-link" href={`mailto:${profile.email}`}>
            Start a conversation
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
        <aside className="principle-card" aria-label="Professional principle">
          <p className="eyebrow">Working principle</p>
          <p className="principle-statement">
            Build with purpose.
            <br />
            Secure with care.
          </p>
          <span className="principle-rule" />
          <p className="principle-note">
            Security should support trustworthy, usable digital services.
          </p>
        </aside>
      </div>
    </section>
  );
}
