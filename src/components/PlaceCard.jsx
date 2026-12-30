import { formatWon } from '../utils';

export default function PlaceCard({ place, onAdd }) {
  return (
    <article className="card">
      <div className="card-emoji" aria-hidden="true">{place.emoji}</div>
      <div className="card-body">
        <span className="badge">{place.area} · {place.category}</span>
        <div className="card-title">
          <h3>{place.name}</h3>
          <span className="card-arrow" aria-hidden="true">→</span>
        </div>
        <p className="card-desc">{place.desc}</p>
        <div className="card-footer">
          <span className="price">예상 {formatWon(place.cost)}</span>
          <button className="btn" onClick={() => onAdd(place)}>담기</button>
        </div>
      </div>
    </article>
  );
}
