import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";

export default function PutRequest() {
  const [id, setId] = useState("1");
  const [form, setForm] = useState({ name: "", department: "", salary: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.put(`/employees/${id}`, {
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
      title="PUT Request"
      definition="Axios PUT replaces an existing resource entirely with the data you send."
    >
      <Section title="Flow">
        <FlowDiagram steps={["React", "Axios PUT", "Backend B", "Axios PUT", "Backend A", "Updated Record"]} />
      </Section>

      <Section title="Syntax">
        <CodeBlock code={`axios.put(url, data, config?)`} />
      </Section>

      <Section title="Project Code">
        <CodeBlock code={`const response = await api.put(\`/employees/\${id}\`, updatedFields);`} />
      </Section>

      <Section title="Live Demo — Replace Employee">
        <form className="demo-form" onSubmit={handleSubmit}>
          <input placeholder="Employee ID" value={id} onChange={(e) => setId(e.target.value)} required />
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
          <button className="btn-primary" type="submit">Send PUT /employees/:id</button>
        </form>
        {error && <p className="error-text">Error: {error}</p>}
        {result && <CodeBlock language="json" code={JSON.stringify(result, null, 2)} />}
      </Section>

      <Section title="Common Mistakes">
        <ul className="bullet-list">
          <li>Using PUT when you only want to update one field — use PATCH instead.</li>
          <li>Omitting required fields, since PUT expects the full resource.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
