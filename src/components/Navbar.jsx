// ============================================================
// 🚀 REACT CONCEPT: DESTRUCTURING PROPS
// Instead of `function Navbar(props)` and then `props.activeSection`,
// we destructure directly in the parameter list — much cleaner!
// ============================================================
import { useState, useEffect } from "react";

function Navbar({ activeSection, theme, onThemeToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  // Change navbar style when user scrolls
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // cleanup
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__logo" onClick={() => scrollToSection("home")}>
        <span className="logo-bracket">&lt;</span>
        <span className="logo-text">RST!!</span>
        <span className="logo-bracket">/&gt;</span>
      </div>

      {/* Desktop Navigation */}
      <ul className="navbar__links">
        {/* 🚀 REACT CONCEPT: LISTS & .map()
            To render a list, use .map() to transform data into JSX.
            Each item MUST have a unique `key` prop — React uses it
            to track changes efficiently (this is the "Virtual DOM" diffing). */}
        {navLinks.map((link) => (
          <li key={link.id}>
            <button
              className={`nav-link ${activeSection === link.id ? "nav-link--active" : ""}`}
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
              {activeSection === link.id && <span className="nav-dot" />}
            </button>
          </li>
        ))}
      </ul>

      <div className="navbar__actions">
        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* Resume Button */}
        <a href="/Raj_Tripathi_Resume.pdf" className="btn btn--outline btn--sm" download>
          Resume ↓
        </a>

        {/* Mobile hamburger */}
        <button
          className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`mobile-nav-link ${activeSection === link.id ? "mobile-nav-link--active" : ""}`}
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;