import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import FlowDiagram from "../components/FlowDiagram";
import CodeBlock from "../components/CodeBlock";

export default function Interceptors() {
  return (
    <TopicLayout
      title="Axios Interceptors"
      definition="Interceptors let you run code before a request is sent, or after a response arrives — before your .then/.catch ever sees it."
    >
      <Section title="Flow">
        <FlowDiagram steps={["Request Created", "Request Interceptor", "Sent to Server", "Response Interceptor", "Your .then/.catch"]} />
      </Section>

      <Section title="Request Interceptor — attach a token">
        <CodeBlock
          code={`api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});`}
        />
      </Section>

      <Section title="Response Interceptor — centralised error logging">
        <CodeBlock
          code={`api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.message);
    return Promise.reject(error);
  }
);`}
        />
      </Section>

      <Section title="Best Practices">
        <ul className="bullet-list">
          <li>Use request interceptors for auth headers and logging.</li>
          <li>Use response interceptors for global error handling and token refresh.</li>
          <li>Always re-throw (Promise.reject) so the calling code can still catch errors.</li>
        </ul>
      </Section>
    </TopicLayout>
  );
}
