// ============================================================
// 🚀 REACT CONCEPT: DERIVED STATE & FILTERING
// Instead of storing filtered data in state (an anti-pattern!),
// we DERIVE it from existing state using .filter().
// Rule: if you can compute it from state, don't store it in state!
// ============================================================
import { useState, useRef } from "react";
import { useInView } from "../hooks/useInView";
import { SectionHeader } from "./About";

const PROJECTS = [
  {
    id: 1,
    title: "RST!! Portfolio",
    description:
      "My personal portfolio website built with React and Vite. Features smooth scrolling, dark mode, and responsive design.",
    tags: ["React", "Vite", "CSS3"],
    category: "frontend",
    image: "🛒",
    color: "#6366f1",
    github: "https://github.com/whorajtripathi/PortFolio_RST",
    live: "https://example.com",
    featured: true,
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description:
      "Real-time weather app using OpenWeather API. Features 7-day forecast, city search, and animated weather icons.",
    tags: ["React", "API", "CSS3"],
    category: "frontend",
    image: "⛅",
    color: "#06b6d4",
    github: "https://github.com/whorajtripathi/Weather_Forecast_Website",
    live: "https://example.com",
    featured: true,
  },
  {
  id: 3,
  title: "DealLens – AI Deal Finder",
  description:
    "AI-powered MERN app that detects products from images or text and compares real-time deals across e-commerce platforms.",
  tags: [
    "React","Node.js","Express","MongoDB","Gemini AI","SerpAPI","JWT","Cloudinary","Multer"
  ],
  category: "fullstack",
  image: "🛍️",
  color: "#8b5cf6",
  github: "https://github.com/whorajtripathi/DealLens",
  live: null,
  featured: true,
},
  {
  id: 4,
  title: "ChatNova – AI Chat Platform",
  description:
    "AI-powered chat platform enabling intelligent real-time conversations through a modern and responsive web interface.",
  tags: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "AI",
    "JWT"
  ],
  category: ["fullstack","backend"],
  image: "💬",
  color: "#3b82f6",
  github: "https://github.com/whorajtripathi/ChatNova",
  live: null,
  featured: true,
},
  {
  id: 6,
  title: "Project Management System",
  description:
    "Role-based project management web app with real-time tracking, dashboards, and task monitoring features.",
  tags: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "JWT",
    "REST API"
  ],
  category: "fullstack",
  image: "📊",
  color: "#f59e0b",
  github: "https://github.com/whorajtripathi/TTL",
  live: null,
  featured: true,
},
  ,
];

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "fullstack", label: "Full Stack" },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredId, setHoveredId] = useState(null);
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef);

  // ============================================================
  // 🚀 DERIVED STATE: filter projects without extra useState
  // This recalculates whenever activeFilter or PROJECTS changes.
  // React re-renders → this line runs again → filtered list updates.
  // ============================================================
  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader
          eyebrow="What I've Built"
          title="Projects"
          subtitle="A selection of things I'm proud of"
        />

        {/* Filter Buttons */}
        <div className="projects__filters">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? "filter-btn--active" : ""}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
              {/* Show count badge */}
              <span className="filter-count">
                {filter.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={sectionRef} className="projects__grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isVisible={isVisible}
              index={index}
              isHovered={hoveredId === project.id}
              onHover={() => setHoveredId(project.id)}
              onLeave={() => setHoveredId(null)}
            />
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <p className="projects__empty">No projects in this category yet!</p>
        )}
      </div>
    </section>
  );
}

// ============================================================
// 🚀 CONCEPT: EVENT HANDLER PROPS
// We pass onHover and onLeave as props to the child.
// The child calls them, but the PARENT owns the state.
// This is called "lifting state up" — a key React pattern!
// ============================================================
function ProjectCard({ project, isVisible, index, isHovered, onHover, onLeave }) {
  return (
    <article
      className={`project-card ${isVisible ? "project-card--visible" : ""} ${project.featured ? "project-card--featured" : ""}`}
      style={{
        animationDelay: `${index * 0.1}s`,
        "--card-accent": project.color,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Featured badge */}
      {project.featured && (
        <span className="featured-badge">⭐ Featured</span>
      )}

      {/* Project Emoji / Image */}
      <div className="project-card__image" style={{ background: `${project.color}15` }}>
        <span className="project-card__emoji">{project.image}</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Tags */}
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="project-card__links">
          <a
            href={project.github}
            className="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          {project.live && (
            <a
              href={project.live}
              className="project-link project-link--live"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default Projects;