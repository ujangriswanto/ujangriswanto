import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "../../data/portfolio.js";
import SectionHeading from "../SectionHeading.jsx";

export default function Contact() {
  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-container">
        <SectionHeading
          id="contact-title"
          eyebrow="05 / Contact"
          title="Let’s talk about meaningful work."
          description="For collaboration, web development, or security discussions, you can reach me directly."
        />
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="contact-invitation">
              Have a project or a team looking for a security-minded developer?
              I’m open to a conversation.
            </p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              Email me
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
          <address className="contact-details">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={18} />
              <span>{profile.email}</span>
            </a>
            <a href={`tel:${profile.phone}`}>
              <Phone aria-hidden="true" size={18} />
              <span>{profile.phoneDisplay}</span>
            </a>
            <p>
              <MapPin aria-hidden="true" size={18} />
              <span>{profile.location}</span>
            </p>
            <ul className="social-links" aria-label="Social profiles">
              {profile.socialLinks.map((social) => {
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${social.label} profile (opens in a new tab)`}
                    >
                      <span className={`social-monogram social-${social.mark}`} aria-hidden="true">
                        {social.mark}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </address>
        </div>
      </div>
    </section>
  );
}
