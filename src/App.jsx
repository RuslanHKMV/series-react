import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesCard from "./components/SeriesCrad.jsx";

function App() {
  const codeRed = series.find((item) => item.title === "Code Red");

  return (
    <>
      <Header platform={platform} count={series.length} />
      <main className="page">
        <SeriesCard
          title={codeRed.title}
          genre={codeRed.genre}
          startYear={codeRed.startYear}
          creator={codeRed.creator.name}
          ended={codeRed.ended}
          nextYear={codeRed.nextSeason?.year}
          seasons={codeRed.seasons}
        />
      </main>
    </>
  );
}

export default App;