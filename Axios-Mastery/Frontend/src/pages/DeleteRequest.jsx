import { useState } from "react";
import api from "../api/axiosInstance";
import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";

export default function DeleteRequest() {
  const [id, setId] = useState("1");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleDelete = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await api.delete(`/employees/${id}`);
      setResult(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <TopicLayout
      title="DELETE Request"
      definition="Axios DELETE removes a resource from the server, identified by its ID."
    >
      <Section title="Flow">
        <FlowDiagram steps={["React", "Axios DELETE", "Backend B", "Axios DELETE", "Backend A", "Record Removed"]} />
      </Section>

      <Section title="Syntax">
        <CodeBlock code={`axios.delete(url, config?)`} />
      </Section>

      <Section title="Project Code">
        <CodeBlock code={`const response = await api.delete(\`/employees/\${id}\`);`} />
      </Section>

      <Section title="Live Demo — Remove Employee">
        <form className="demo-form" onSubmit={handleDelete}>
          <input placeholder="Employee ID" value={id} onChange={(e) => setId(e.target.value)} required />
          <button className="btn-danger" type="submit">Send DELETE /employees/:id</button>
        </form>
        {error && <p className="error-text">Error: {error}</p>}
        {result && <CodeBlock language="json" code={JSON.stringify(result, null, 2)} />}
      </Section>

      <Section title="Common Mistakes">
        <ul className="bullet-list">
          <li>Not confirming with the user before deleting in a real app.</li>
          <li>Assuming the response has a body — some APIs return 204 No Content.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
