import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";
import InterviewAccordion from "../components/InterviewAccordion";

export default function GetRequest() {
  const [employees, setEmployees] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/employees");
      setEmployees(response.data.data || response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TopicLayout
      title="GET Request"
      definition="Axios GET is used to retrieve data from a server without modifying anything."
    >
      <Section title="Flow">
        <FlowDiagram steps={["React", "Axios", "Backend B", "Axios", "Backend A", "JSON"]} />
      </Section>

      <Section title="Syntax">
        <CodeBlock code={`axios.get(url, config?)`} />
      </Section>

      <Section title="Project Code">
        <CodeBlock
          code={`const response = await api.get("/employees");
setEmployees(response.data.data);`}
        />
      </Section>

      <Section title="Live Demo">
        <button className="btn-primary" onClick={fetchEmployees} disabled={loading}>
          {loading ? "Sending..." : "Send GET /employees"}
        </button>
        {error && <p className="error-text">Error: {error}</p>}
        {employees && (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.department}</td>
                  <td>${e.salary.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>

      <Section title="Common Mistakes">
        <ul className="bullet-list">
          <li>Forgetting to <code>await</code> the request.</li>
          <li>Not handling the rejected promise with try/catch.</li>
          <li>Assuming <code>response.data</code> is always an array — check the API shape.</li>
        </ul>
      </Section>

      <Section title="Interview Questions">
        <InterviewAccordion
          items={[
            {
              q: "What is the difference between fetch and axios?",
              a: "Axios automatically transforms JSON, throws on non-2xx responses, supports interceptors and cancellation, and works the same way in Node and the browser. fetch requires manual JSON parsing and only rejects on network failure, not on HTTP error codes.",
            },
            {
              q: "Does axios.get send a request body?",
              a: "No — GET requests don't have a body by convention. Use the config's `params` option to send query parameters instead.",
            },
          ]}
        />
      </Section>
    </TopicLayout>
  );
}
