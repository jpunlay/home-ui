import { projects } from '../content.js';

/** Hello World: the things I've built. */
export function ProjectList() {
  return (
    <div className="projects">
      <p className="projects__intro">
        Things I’ve built and run end to end: design, mobile and web apps, backend, payments and
        launch.
      </p>
      {projects.map((p) => (
        <section key={p.id} className="project" aria-labelledby={`project-${p.id}`}>
          <div className="project__text">
            <div className="project__head">
              <img className="project__icon" src={p.icon} alt="" width="56" height="56" />
              <div>
                <h2 id={`project-${p.id}`} className="project__name">
                  {p.name}
                </h2>
                <p className="project__tagline">{p.tagline}</p>
              </div>
            </div>
            <p className="project__meta">
              <span>{p.role}</span>
              <span>{p.platforms}</span>
            </p>
            <p>{p.summary}</p>
            <ul className="project__highlights">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <ul className="project__stack" aria-label="Built with">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="project__links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </p>
          </div>
          {p.screenshot && (
            <figure className="project__shot">
              <img src={p.screenshot} alt={`${p.name} home screen`} loading="lazy" />
            </figure>
          )}
        </section>
      ))}
    </div>
  );
}
