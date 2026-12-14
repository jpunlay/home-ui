import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const NEW_ISSUE = 'https://github.com/jpunlay/home-ui/issues/new';

/**
 * Feedback goes to a GitHub issue. The form opens GitHub's new-issue page with
 * the title and description filled in, so no token ever ships in the bundle.
 */
export function Feedback({ show, onClose }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const params = new URLSearchParams({
      title: form.issueTitle.value.trim(),
      body: form.issueBody.value.trim(),
    });
    window.open(`${NEW_ISSUE}?${params}`, '_blank', 'noopener');
    form.reset();
    onClose();
  }

  return (
    <Modal show={show} onHide={onClose} centered contentClassName="sheet" aria-labelledby="feedback-title">
      <Form onSubmit={submit}>
        <Modal.Header closeButton closeVariant="white">
          <Modal.Title id="feedback-title" className="prompt">
            feedback
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group controlId="issueTitle" className="mb-3">
            <Form.Label>Summary</Form.Label>
            <Form.Control required autoComplete="off" />
          </Form.Group>
          <Form.Group controlId="issueBody">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={4} />
          </Form.Group>
          <Form.Text className="sheet__hint">Opens a GitHub issue with this filled in.</Form.Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-light" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button variant="light" size="sm" type="submit">
            Continue on GitHub
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
