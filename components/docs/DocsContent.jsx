export default function DocsContent({ title, description, children }) {
  return (
    <article className="docs-article">
      <header className="docs-article__header">
        <h1 className="docs-article__title">{title}</h1>
        {description && (
          <p className="docs-article__description">{description}</p>
        )}
      </header>
      <div className="docs-article__body">{children}</div>
    </article>
  );
}
