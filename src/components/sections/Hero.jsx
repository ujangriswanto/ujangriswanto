import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { profile } from "../../data/portfolio.js";

export default function Hero() {
  return (
    <section className="hero-section page-container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="eyebrow-mark" aria-hidden="true" />
          Cybersecurity Specialist
        </p>
        <h1 id="hero-title">{profile.tagline}</h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experience">
            Explore My Experience
            <ArrowDown aria-hidden="true" size={17} />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
        <p className="availability">
          <span className="availability-dot" aria-hidden="true" />
          Open to opportunities and collaboration
        </p>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="visual-orbit orbit-outer" />
        <div className="visual-orbit orbit-inner" />
        <div className="visual-crosshair crosshair-horizontal" />
        <div className="visual-crosshair crosshair-vertical" />
        <div className="visual-node node-top" />
        <div className="visual-node node-right" />
        <div className="visual-node node-bottom" />
        <div className="visual-core">
          <ShieldCheck size={52} strokeWidth={1.2} />
          <span>BUILD · SECURE · DETECT · RESPOND</span>
        </div>
        <span className="visual-coordinate coordinate-top">SECURITY / 01</span>
        <span className="visual-coordinate coordinate-bottom">APPLICATIONS + INFRASTRUCTURE</span>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" size={16} />
      </a>
    </section>
  );
}
