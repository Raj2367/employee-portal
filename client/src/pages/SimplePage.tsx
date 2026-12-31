export function SimplePage({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action: string;
}) {
  return (
    <div className="placeholder-page">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <button className="primary-button">{action}</button>
      <div className="placeholder-card">
        <span className="placeholder-icon">□</span>
        <h2>{title}</h2>
        <p>This page is ready for the next frontend implementation step.</p>
      </div>
    </div>
  );
}
