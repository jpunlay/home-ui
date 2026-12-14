import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { education, experience, projects, skills } from '../content.js';

const LOREM =
  'Ipsum molestiae natus adipisci modi eligendi? Debitis amet quae unde commodi aspernatur ' +
  'enim, consectetur. Cumque deleniti temporibus ipsam atque a dolores quisquam quisquam ' +
  'adipisci possimus laboriosam. Quibusdam facilis doloribus debitis! Sit quasi quod accusamus ' +
  'eos quod.';

export function Resume({ show, onClose }) {
  return (
    <Modal
      size="xl"
      show={show}
      onHide={onClose}
      scrollable
      contentClassName="sheet"
      aria-labelledby="resume-title"
    >
      <Modal.Header closeButton closeVariant="white">
        <div>
          <Modal.Title id="resume-title">Jesus Punlay</Modal.Title>
          <p className="resume__contact">
            (843) 290-8539 | jpunlay@gmail.com | 2452 Gordal Trail, New Hill, NC 27562
          </p>
        </div>
      </Modal.Header>
      <Modal.Body className="resume">
        <p>{LOREM}</p>

        <h2>Projects</h2>
        {projects.map((p) => (
          <section key={p.id} className="resume__item">
            <h3>{p.name}</h3>
            <p className="resume__muted resume__tagline">{p.tagline}</p>
            <p className="resume__muted resume__meta">
              <span>
                {p.role}, {p.platforms}
              </span>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
            </p>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="resume__muted">{p.stack.join(', ')}</p>
          </section>
        ))}

        <h2>Experience</h2>
        {experience.map((job) => (
          <section key={job.company} className="resume__item">
            <h3>{job.company}</h3>
            <ul className="resume__roles">
              {job.roles.map((r) => (
                <li key={r.title}>
                  <span className="resume__role">{r.title}</span>
                  <span className="resume__muted">{r.dates}</span>
                  <span className="resume__muted">{r.place}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <h2>Skills</h2>
        <dl className="resume__skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <h2>Education</h2>
        {education.map((e) => (
          <section key={e.school} className="resume__item">
            <h3>{e.school}</h3>
            <p className="resume__muted resume__meta">
              <span>{e.field}</span>
              <span>{e.dates}</span>
            </p>
          </section>
        ))}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-light" size="sm" onClick={onClose}>
          Close
        </Button>
        <Button variant="light" size="sm" onClick={() => window.print()}>
          Download
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
