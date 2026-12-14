/** The home page: zooming image cards, two on top and three below. */
export function CardGrid({ sections, onOpen }) {
  return (
    <div className="card-grid">
      {sections.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`zoom-card zoom-card--${s.row}`}
          data-card={s.id}
          onClick={() => onOpen(s.id)}
          aria-label={`Open ${s.title}`}
        >
          <img
            className="zoom-card__img"
            src={s.image}
            alt=""
            style={{ viewTransitionName: `card-${s.id}`, '--photo-light': s.light ?? 1 }}
          />
          <span className="zoom-card__mask" aria-hidden="true" />
          <span className="zoom-card__label prompt">{s.label}</span>
        </button>
      ))}
    </div>
  );
}
