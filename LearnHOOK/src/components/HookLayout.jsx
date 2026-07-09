import Signature from './Signature.jsx';
import { Section, Callout, DemoCard } from './Section.jsx';
import CodeCompare from './CodeCompare.jsx';
import { MistakeItem, QAItem } from './ListItems.jsx';

// This is the one template every hook page is built from. Each page file
// (UseStatePage.jsx, UseEffectPage.jsx, ...) just supplies the content object
// below plus its own Without/With demo components — this file is only
// responsible for laying it all out consistently.
//
// content shape:
// {
//   number, title, signature, tagline,
//   whatIsIt, whyNeeded,
//   problem: { text, code },
//   solution: { text, code },
//   internals, realWorld: [], whenNotToUse: [], whenToUse: [],
//   comparison: { title, color, bg, body },
//   interview: [{q,a}], mistakes: [{bad,fix}],
//   demoLabel
// }
export default function HookLayout({ content, WithoutDemo, WithDemo }) {
  const c = content;
  return (
    <div>
      <div className="eyebrow">Hook {String(c.number).padStart(2, '0')} of 08</div>
      <h1 className="page-title">{c.title}</h1>
      <p className="tagline">{c.tagline}</p>

      <Signature parts={c.signature} />

      <Section title="1. What is it?">
        <p>{c.whatIsIt}</p>
      </Section>

      <Section title="2. Why do we need it?">
        <p>{c.whyNeeded}</p>
      </Section>

      <Section title="3 & 4. The problem without it, and the fix with it">
        <p>{c.problem.text}</p>
        <CodeCompare badCode={c.problem.code} goodCode={c.solution.code} note={c.solution.text} />
      </Section>

      <Section title="5. How it works internally">
        <p>{c.internals}</p>
      </Section>

      <Section title="6. Real-world examples">
        <ul className="clean">{c.realWorld.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </Section>

      <Section title="7. When NOT to use it">
        <ul className="clean">{c.whenNotToUse.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </Section>

      <Section title="8. When to use it">
        <ul className="clean">{c.whenToUse.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </Section>

      {c.comparison && (
        <Callout title={c.comparison.title} color={c.comparison.color} bg={c.comparison.bg}>
          <p style={{ margin: 0 }}>{c.comparison.body}</p>
        </Callout>
      )}

      <Section title="9. Interview questions">
        {c.interview.map((qa, i) => <QAItem key={i} q={qa.q} a={qa.a} />)}
      </Section>

      <Section title="10. Common mistakes">
        {c.mistakes.map((m, i) => <MistakeItem key={i} bad={m.bad} fix={m.fix} />)}
      </Section>

      <Section title="Try it live — both versions, actually running">
        <p style={{ marginTop: -4 }}>
          Open your browser console before clicking anything below — both demos log what's
          actually happening on every render, so you can watch the difference instead of
          just reading about it.
        </p>
        <div className="code-compare">
          <DemoCard label="without-hook version — running">
            <WithoutDemo />
          </DemoCard>
          <DemoCard label="with-hook version — running">
            <WithDemo />
          </DemoCard>
        </div>
      </Section>
    </div>
  );
}
