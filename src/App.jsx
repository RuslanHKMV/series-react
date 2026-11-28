import { useState } from "react";
import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  const toggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const filteredSeries = onlyRunning
    ? series.filter((item) => !item.ended)
    : series;

  const displayedSeries = sortByYear
    ? [...filteredSeries].sort((a, b) => a.startYear - b.startYear)
    : filteredSeries;

  return (
    <>
      <Header
        platform={platform}
        count={series.length}
        savedCount={savedIds.length}
      />
      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning((prev) => !prev)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear((prev) => !prev)}
          >
            מיון לפי שנה
          </button>
        </div>

        <h2 className="page__title">הסדרות ({displayedSeries.length})</h2>
        <SeriesList
          series={displayedSeries}
          savedIds={savedIds}
          onToggleSave={toggleSaved}
        />
      </main>
    </>
  );
}

export default App;