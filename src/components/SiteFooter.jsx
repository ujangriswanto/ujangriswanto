import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <a className="footer-wordmark" href="#home">
          Ujang Riswanto<span>.</span>
        </a>
        <p>Build. Secure. Detect. Respond.</p>
        <span className="copyright">
          © {new Date().getFullYear()} Ujang Riswanto
        </span>
        <a className="back-to-top" href="#home" aria-label="Back to top">
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
    </footer>
  );
}
