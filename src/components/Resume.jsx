import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { projects } from '../content.js';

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
            (123)456-7890 | jpunlay@gmail.com | 101 main stareet; Knightdale, NC; 27545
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
        <p>{LOREM}</p>
        <h2>Languages | Frameworks | Other skills</h2>
        <p>{LOREM}</p>
        <h2>Education</h2>
        <p>{LOREM}</p>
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
