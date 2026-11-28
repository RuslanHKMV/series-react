import { useState } from "react";
import SeasonList from "./SeasonList.jsx";

function SeriesCard({
  title,
  genre,
  startYear,
  creator,
  ended,
  nextYear,
  seasons,
  isSaved,
  onToggleSave,
}) {
  const [localSaved, setLocalSaved] = useState(false);
  const [showSeasons, setShowSeasons] = useState(false);

  const saved = isSaved !== undefined ? isSaved : localSaved;

  const handleSaveClick = () => {
    if (onToggleSave) {
      onToggleSave();
    } else {
      setLocalSaved((prev) => !prev);
    }
  };

  const cardClass = saved ? "series-card series-card--saved" : "series-card";
  const badgeClass = ended ? "badge badge--ended" : "badge badge--running";
  const statusText = ended ? "הסתיימה" : "משודרת";

  return (
    <article className={cardClass}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={badgeClass}>{statusText}</span>
      </div>

      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>

      <p className="series-card__meta">
        {seasons.length > 0 ? `${seasons.length} עונות` : "עוד אין עונות"}
      </p>

      {nextYear !== undefined && (
        <p className="series-card__next">עונה חדשה ב־{nextYear}</p>
      )}

      <div className="series-card__actions">
        <button className="btn" onClick={handleSaveClick}>
          {saved ? "★ שמורה" : "☆ לשמור"}
        </button>
        <button
          className="btn"
          onClick={() => setShowSeasons((prev) => !prev)}
        >
          {showSeasons ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>

      {showSeasons && <SeasonList seasons={seasons} />}
    </article>
  );
}

export default SeriesCard;