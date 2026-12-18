import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import About from "./components/sections/About.jsx";
import Contact from "./components/sections/Contact.jsx";
import Experience from "./components/sections/Experience.jsx";
import Hero from "./components/sections/Hero.jsx";
import Services from "./components/sections/Services.jsx";
import Skills from "./components/sections/Skills.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import useTheme from "./hooks/useTheme.js";

export default function App() {
  const [theme, setTheme] = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        theme={theme}
        onThemeToggle={() =>
          setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))
        }
      />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
      {showBackToTop && (
        <a className="floating-top" href="#home" aria-label="Back to top">
          <ArrowUp aria-hidden="true" size={18} />
        </a>
      )}
    </>
  );
}
