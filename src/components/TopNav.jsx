import { useState } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import mark from '../images/jp-mark.png';
import { Resume } from './Resume.jsx';
import { Feedback } from './Feedback.jsx';

export function TopNav({ onHome, onOpen }) {
  const [showResume, setShowResume] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <>
      <Navbar variant="dark" expand="md" className="topnav" collapseOnSelect>
        <Navbar.Brand
          href={import.meta.env.BASE_URL}
          className="topnav__brand"
          onClick={(e) => {
            e.preventDefault();
            onHome();
          }}
        >
          <img src={mark} alt="JP" height="32" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="topnav-links" />
        <Navbar.Collapse id="topnav-links">
          <Nav className="me-auto">
            <Nav.Link as="button" eventKey="blog" onClick={() => onOpen('articles')}>
              blog
            </Nav.Link>
            <Nav.Link as="button" eventKey="resume" onClick={() => setShowResume(true)}>
              resume
            </Nav.Link>
            <Nav.Link as="button" eventKey="feedback" onClick={() => setShowFeedback(true)}>
              feedback
            </Nav.Link>
          </Nav>
          <a
            className="topnav__repo"
            href="https://github.com/jpunlay/home-ui"
            aria-label="Source on GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} size="lg" />
          </a>
        </Navbar.Collapse>
      </Navbar>

      <Resume show={showResume} onClose={() => setShowResume(false)} />
      <Feedback show={showFeedback} onClose={() => setShowFeedback(false)} />
    </>
  );
}
