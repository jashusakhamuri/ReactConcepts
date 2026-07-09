import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";

export default function PostRequest() {
  const [form, setForm] = useState({ name: "", department: "", salary: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.post("/employees", {
        ...form,
        salary: Number(form.salary),
      });
      setResult(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <TopicLayout
      title="POST Request"
      definition="Axios POST is used to create new data on the server by sending a request body."
    >
      <Section title="Flow">
        <FlowDiagram steps={["React Form", "Axios POST", "Backend B", "Axios POST", "Backend A", "New Record"]} />
      </Section>

      <Section title="Syntax">
        <CodeBlock code={`axios.post(url, data, config?)`} />
      </Section>

      <Section title="Project Code">
        <CodeBlock
          code={`const response = await api.post("/employees", {
  name, department, salary
});`}
        />
      </Section>

      <Section title="Live Demo — Add Employee">
        <form className="demo-form" onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <input
            placeholder="Salary"
            type="number"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
            required
          />
          <button className="btn-primary" type="submit">Send POST /employees</button>
        </form>
        {error && <p className="error-text">Error: {error}</p>}
        {result && <CodeBlock language="json" code={JSON.stringify(result, null, 2)} />}
      </Section>

      <Section title="Common Mistakes">
        <ul className="bullet-list">
          <li>Forgetting to set <code>Content-Type: application/json</code> (Axios does this by default).</li>
          <li>Sending form fields as strings when the API expects numbers.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
