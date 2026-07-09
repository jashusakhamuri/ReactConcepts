import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";

export default function Loading() {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState(null);

  const load = async () => {
    setLoading(true);
    setEmployees(null);
    try {
      const response = await api.get("/employees");
      setEmployees(response.data.data || response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TopicLayout
      title="Loading States"
      definition="Show the user something while a request is in flight, instead of a blank screen."
    >
      <Section title="Flow">
        <FlowDiagram steps={["Loading = true", "Request Sent", "Response Arrives", "Loading = false"]} />
      </Section>

      <Section title="Project Code">
        <CodeBlock
          code={`setLoading(true);
try {
  const response = await api.get("/employees");
  setEmployees(response.data.data);
} finally {
  setLoading(false);
}`}
        />
      </Section>

      <Section title="Live Demo — Skeleton Loading">
        <button className="btn-primary" onClick={load}>Load Employees</button>
        {loading && (
          <div className="skeleton-list">
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
          </div>
        )}
        {employees && !loading && (
          <ul className="bullet-list">
            {employees.slice(0, 5).map((e) => (
              <li key={e.id}>{e.name} — {e.department}</li>
            ))}
          </ul>
        )}
      </Section>
    </TopicLayout>
  );
}
