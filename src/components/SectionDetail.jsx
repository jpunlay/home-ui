import { useEffect, useRef } from 'react';
import sign from '../images/sign.jpg';
import { ProjectList } from './ProjectList.jsx';

/** An opened card: the image zooms up into a banner and the content follows. */
export function SectionDetail({ section, onClose }) {
  const backRef = useRef(null);

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <article className="detail" aria-labelledby="detail-title">
      <header className="detail__banner">
        <img
          className="detail__banner-img"
          src={section.image}
          alt=""
          style={{ viewTransitionName: `card-${section.id}`, '--photo-light': section.light ?? 1 }}
        />
        <span className="detail__banner-mask" aria-hidden="true" />
        <h1 id="detail-title" className="detail__title prompt">
          {section.label}
        </h1>
        <button ref={backRef} type="button" className="detail__back" onClick={onClose}>
          <span aria-hidden="true">&lt;</span> back
        </button>
      </header>

      <div className="detail__body">
        {section.id === 'projects' ? (
          <ProjectList />
        ) : (
          <div className="prose">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </div>

      <img className="detail__sign" src={sign} alt="Jesus Punlay signature" />
    </article>
  );
}
