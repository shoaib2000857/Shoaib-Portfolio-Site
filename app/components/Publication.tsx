import { papers } from "../data/site";

export function Publication({
  paper,
  details = false,
}: {
  paper: (typeof papers)[number];
  details?: boolean;
}) {
  return (
    <article className="publication" data-reveal>
      <div className="publication-meta mono">
        <span>{paper.date}</span>
        <span>arXiv · {paper.number}</span>
      </div>
      <div>
        <h3>
          <a href={paper.href}>
            {paper.title} <span aria-hidden="true">↗</span>
          </a>
        </h3>
        {details && <p>{paper.description}</p>}
        {details && (
          <dl className="paper-metrics">
            {paper.metrics.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
