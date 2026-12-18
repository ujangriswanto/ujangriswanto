import {
  Activity,
  ClipboardList,
  Code2,
  FileSearch,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import { skillGroups } from "../../data/portfolio.js";
import SectionHeading from "../SectionHeading.jsx";

const skillIcons = {
  activity: Activity,
  scan: ScanSearch,
  shield: ShieldCheck,
  "file-search": FileSearch,
  code: Code2,
  clipboard: ClipboardList,
};

export default function Skills() {
  return (
    <section className="content-section page-container" id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="03 / Skills"
        title="A practical security toolkit."
        description="Capabilities shaped by a combination of software development and hands-on security responsibilities."
      />
      <div className="skill-grid">
        {skillGroups.map((group, index) => {
          const Icon = skillIcons[group.icon];

          return (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-top">
                <span className="skill-icon-wrap">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                </span>
                <span className="card-index">0{index + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="skill-tags" aria-label={`${group.title} topics`}>
                {group.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
