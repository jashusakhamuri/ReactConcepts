import TopicLayout from "../components/TopicLayout";
import Section from "../components/Section";
import InterviewAccordion from "../components/InterviewAccordion";

const questions = [
  { q: "What is Axios?", a: "A promise-based HTTP client for the browser and Node.js, built on top of XMLHttpRequest / http, with automatic JSON handling and a rich config API." },
  { q: "Why choose Axios over the native fetch API?", a: "Automatic JSON transforms, rejection on non-2xx status codes, request/response interceptors, built-in timeout support, and identical behaviour in Node and the browser." },
  { q: "What is an Axios instance and why use one?", a: "It's a pre-configured copy of axios created with axios.create(), carrying a shared baseURL, headers, and timeout so you don't repeat config on every call." },
  { q: "What are interceptors used for?", a: "Running logic before a request is sent (e.g. attaching an auth token) or after a response arrives (e.g. centralised error handling or token refresh)." },
  { q: "How do you cancel an Axios request?", a: "Pass an AbortController's signal in the config; calling controller.abort() cancels the in-flight request." },
  { q: "How does Axios handle errors differently from fetch?", a: "Axios rejects the promise for any status outside the 2xx range, while fetch only rejects on network failure — you must check response.ok manually with fetch." },
  { q: "What's the difference between PUT and PATCH?", a: "PUT replaces the entire resource with the payload you send; PATCH applies a partial update, changing only the fields provided." },
  { q: "How do you send query parameters with Axios?", a: "Pass a params object in the config: axios.get(url, { params: { search: 'x' } }); Axios serialises it into the query string." },
  { q: "How do you set a global timeout?", a: "Set the timeout option (in ms) either per-request or on an Axios instance created with axios.create()." },
  { q: "Why use async/await instead of .then/.catch with Axios?", a: "Both work identically under the hood; async/await tends to read more like synchronous code and simplifies error handling with try/catch, especially for sequential requests." },
];

export default function InterviewQuestions() {
  return (
    <TopicLayout title="Interview Questions" definition="The Axios questions that come up most often in frontend and full-stack interviews.">
      <Section>
        <InterviewAccordion items={questions} />
      </Section>
    </TopicLayout>
  );
}
