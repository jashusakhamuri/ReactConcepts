export default function FlowDiagram({ steps }) {
  return (
    <div className="flow-diagram">
      {steps.map((step, i) => (
        <div className="flow-step-wrapper" key={i}>
          <div className="flow-step">{step}</div>
          {i < steps.length - 1 && <div className="flow-arrow">↓</div>}
        </div>
      ))}
    </div>
  );
}
