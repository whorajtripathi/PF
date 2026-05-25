// ============================================================
// 🚀 REACT CONCEPT #1: IMPORTING
// In React, every file is a "module". We use `import` to
// bring in things from other files or packages.
// ============================================================
import { useState, useEffect, useRef } from "react";

// Importing child components (we build these separately
// so each part of the UI has its OWN file — this is the
// "component-based architecture" that makes React powerful)
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./components/Customcursor";

// Importing global CSS styles
import "./styles/global.css";

// ============================================================
// 🚀 REACT CONCEPT #2: COMPONENTS
// A React component is just a JavaScript FUNCTION that
// returns JSX (which looks like HTML but IS JavaScript).
// The name MUST start with a Capital Letter.
// ============================================================
function App() {
  // ============================================================
  // 🚀 REACT CONCEPT #3: STATE (useState Hook)
  // `state` = data that can change over time.
  // When state changes, React automatically RE-RENDERS the UI.
  //
  // Syntax: const [value, setValue] = useState(initialValue)
  //   - `value`    → the current value (READ)
  //   - `setValue` → function to UPDATE the value
  // ============================================================
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState("dark"); // 'dark' or 'light'
  const [isLoading, setIsLoading] = useState(true);

  // ============================================================
  // 🚀 REACT CONCEPT #4: useEffect Hook
  // Runs SIDE EFFECTS — code that runs after the component
  // renders. The second argument [] is the "dependency array":
  //   []        → runs ONCE after first render (like componentDidMount)
  //   [x, y]   → runs when x or y changes
  //   (nothing) → runs after EVERY render
  // ============================================================
  useEffect(() => {
    // Simulate a loading screen on first visit
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer); // 🧹 Cleanup function (prevents memory leaks)
  }, []); // ← empty array = run once

  // Apply theme class to the root HTML element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]); // ← runs whenever `theme` changes

  // Track which section is currently visible using IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 } // trigger when 40% of section is visible
    );

    sections.forEach((section) => observer.observe(section));

    // Cleanup: unobserve when component unmounts
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // ============================================================
  // 🚀 REACT CONCEPT #5: CONDITIONAL RENDERING
  // We can show/hide elements based on state using && or ternary
  // ============================================================
  if (isLoading) {
    return <LoadingScreen />;
  }

  // ============================================================
  // 🚀 REACT CONCEPT #6: JSX RETURN
  // This is what gets rendered to the DOM.
  // JSX rules: one root element, className not class, camelCase events
  // ============================================================
  return (
    <div className="app">
      {/* 🚀 REACT CONCEPT #7: PASSING PROPS
          Props = data passed FROM parent TO child.
          Like HTML attributes but for your own components!
          Child reads them as: function Child({ propName }) { ... } */}
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

// ============================================================
// A simple loading screen component defined in the same file
// (fine for small components!)
// ============================================================
function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loading-logo">
        <span className="loading-bracket">&lt;</span>
        <span className="loading-name">RST!!</span>
        <span className="loading-bracket">/&gt;</span>
      </div>
      <div className="loading-bar">
        <div className="loading-fill" />
      </div>
    </div>
  );
}

// ============================================================
// 🚀 REACT CONCEPT #8: EXPORTING
// `export default` means "this is the main thing this file exports"
// Other files can then `import App from './App'`
// ============================================================
export default App;