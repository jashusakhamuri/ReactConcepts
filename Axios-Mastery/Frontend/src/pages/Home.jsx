import { Link } from "react-router-dom";
import FlowDiagram from "../components/FlowDiagram";
import Section from "../components/Section";

const cards = [
  { to: "/get", title: "Theory", desc: "Learn Axios methods from GET to DELETE, step by step.", icon: "📘" },
  { to: "/crud-demo", title: "Live Project", desc: "Real CRUD operations against a running Express API.", icon: "💻" },
  { to: "/instance", title: "Code Snippets", desc: "See the exact project code behind every concept.", icon: "📚" },
  { to: "/interview", title: "Interview Qs", desc: "Common Axios interview questions, answered.", icon: "🎯" },
];

export default function Home() {
  return (
    <div className="topic-page">
      <h1 className="topic-title">Axios Mastery</h1>
      <p className="topic-definition">
        Learn Axios from beginner to advanced by building two Express backends and one
        React frontend — the same way real companies structure their services.
      </p>

      <Section title="Project Architecture">
        <FlowDiagram
          steps={[
            "React Frontend",
            "Axios Request",
            "Backend B — API Gateway",
            "Axios Request",
            "Backend A — Data Service",
            "JSON Database",
          ]}
        />
        <p className="muted">
          The frontend never talks to Backend A directly. It always goes through
          Backend B, which itself uses Axios to fetch and forward data — exactly how
          microservices communicate in production.
        </p>
      </Section>

      <div className="card-grid">
        {cards.map((c) => (
          <Link to={c.to} className="glass-card feature-card" key={c.to}>
            <div className="feature-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
