export default function Steps({ children }) {
  return <div className="docs-steps">{children}</div>;
}

export function Step({ number, title, children }) {
  return (
    <div className="docs-step">
      <div className="docs-step__indicator">
        <span className="docs-step__number">{number}</span>
        <div className="docs-step__line" />
      </div>
      <div className="docs-step__content">
        {title && <h4 className="docs-step__title">{title}</h4>}
        <div className="docs-step__body">{children}</div>
      </div>
    </div>
  );
}
