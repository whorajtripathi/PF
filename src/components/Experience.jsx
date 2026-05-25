import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { SectionHeader } from "./About";

const TIMELINE = [
  {
    id: 1,
    type: "work",
    icon: "💼",
    title: "Full Stack Developer Intern",
    org: "Tata Technologies Ltd.",
    period: "Dec 2025 – Jan 2026",
    location: "Pune, India (Offline)",
    description:
      "Developed and enhanced full-stack web applications with secure authentication, RESTful APIs,and database integration. Contributed to responsive dashboards and real-time data visualizations while collaborating with cross-functional teams..",
    highlights: [ "React","Node.js","Express","MongoDB","JWT","REST APIs", "Git"],
  },
  {
    id: 2,
    type: "education",
    icon: "🎓",
    title: "B.Tech in Computer Science",
    org: "D Y Patil College of Engineering, Akurdi, Pune",
    period: "2023 – 2027",
    location: "Pune, Maharashtra",
    description:
      "Studying computer science with a focus on web technologies, data structures, and software engineering. Active member of the coding club.",
    highlights: ["DSA", "DBMS", "OS", "Web Dev"],
  },
  {
  id: 3,
  type: "achievement",
  icon: "🏆",
  title: "Smart India Hackathon 2025",
  org: "Government of India",
  period: "2025",
  location: "India",
  description:
    "Selected for Round 2 of Smart India Hackathon 2025 as Team Lead, leading the development and presentation of an innovative problem-solving solution.",
  highlights: ["Team Lead", "Innovation", "Problem Solving"],
},
  {
    id: 4,
    type: "education",
    icon: "📚",
    title: "Full Stack Web Development",
    org: " freeCodeCamp",
    period: "2024 – 2025",
    location: "Self-paced",
    description:
      "Completed 300+ hours of structured learning covering HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
    highlights: ["MERN Stack", "REST APIs", "Authentication"],
  },
];

// ============================================================
// 🚀 CONCEPT: OBJECT-BASED CONFIG (instead of multiple if/else)
// Instead of: if (type === 'work') return 'work-color'
//             if (type === 'education') return 'edu-color' ...
// We use a lookup object — much cleaner and more scalable!
// ============================================================
const TYPE_STYLES = {
  work: { color: "#6366f1", bg: "#6366f120" },
  education: { color: "#10b981", bg: "#10b98120" },
  achievement: { color: "#f59e0b", bg: "#f59e0b20" },
};

function Experience() {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeader
          eyebrow="My Journey"
          title="Experience & Education"
          subtitle="Where I've been, what I've learned"
        />

        {/* Timeline */}
        <div ref={sectionRef} className="timeline">
          {TIMELINE.map((item, index) => {
            const style = TYPE_STYLES[item.type];
            return (
              <TimelineItem
                key={item.id}
                item={item}
                style={style}
                isVisible={isVisible}
                index={index}
                isLeft={index % 2 === 0} // alternate left/right on desktop
              />
            );
          })}

          {/* Timeline center line */}
          <div className="timeline__line" />
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, style, isVisible, index, isLeft }) {
  return (
    <div
      className={`timeline-item ${isLeft ? "timeline-item--left" : "timeline-item--right"} ${isVisible ? "timeline-item--visible" : ""}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Center dot */}
      <div
        className="timeline-dot"
        style={{ background: style.color, boxShadow: `0 0 0 4px ${style.bg}` }}
      >
        <span>{item.icon}</span>
      </div>

      {/* Card */}
      <div className="timeline-card" style={{ "--accent": style.color }}>
        <div className="timeline-card__header">
          <div>
            <h3 className="timeline-card__title">{item.title}</h3>
            <p className="timeline-card__org" style={{ color: style.color }}>
              {item.org}
            </p>
          </div>
          <div className="timeline-card__meta">
            <span className="timeline-period">{item.period}</span>
            <span className="timeline-location">📍 {item.location}</span>
          </div>
        </div>

        <p className="timeline-card__desc">{item.description}</p>

        <div className="timeline-card__tags">
          {item.highlights.map((tag) => (
            <span key={tag} className="tag tag--sm" style={{ borderColor: style.color }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;