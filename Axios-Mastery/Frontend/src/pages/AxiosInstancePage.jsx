import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import CodeBlock from "../components/CodeBlock";

export default function AxiosInstancePage() {
  return (
    <TopicLayout
      title="Axios Instance"
      definition="An Axios instance is a pre-configured copy of axios with its own baseURL, headers, and timeout — so you don't repeat config on every call."
    >
      <Section title="Why use it?">
        <p className="muted">
          Instead of writing the full backend URL in every request, create one instance
          and reuse it everywhere in the app.
        </p>
      </Section>

      <Section title="Syntax">
        <CodeBlock
          code={`const api = axios.create({
  baseURL: "http://localhost:6000",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});`}
        />
      </Section>

      <Section title="Project Code (src/api/axiosInstance.js)">
        <CodeBlock
          code={`import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:6000",
  timeout: 8000,
});

export default api;`}
        />
      </Section>

      <Section title="Best Practices">
        <ul className="bullet-list">
          <li>Create exactly one instance per backend your app talks to.</li>
          <li>Keep the instance in its own file so interceptors live in one place.</li>
          <li>Read the baseURL from an environment variable in real projects.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
