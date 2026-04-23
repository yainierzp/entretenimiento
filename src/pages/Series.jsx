import { useState } from "react";
import "../estilos/Series.css";

function ListofSerie({ series }) {
  const [selectedSeries, setselectedSeries] = useState(null);

  const openModalS = (serie) => {
    setselectedSeries(serie);
  };
  const closedModalS = () => {
    setselectedSeries(null);
  };

  return (
    <div className="cajaSeries">
      <h1>Lista de Series</h1>
      <div className="linkHome">
        <a href="/">Ir a Home</a>
      </div>
      <div className="volver">
        <a href="/peliculas">Popular Peliculas</a>
      </div>
      <ul className="gallery">
        {series.map((serie) => (
          <li key={serie.id} className="card">
            <h3
              onClick={() => {
                openModalS(serie);
              }}
            >
              {serie.title}
            </h3>
            <p> {serie.year}</p>
            <img src={serie.img} alt={serie.title} />
          </li>
        ))}
      </ul>

      {selectedSeries && (
        <div className="modal-overlay" onClick={closedModalS}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedSeries.title}</h2>
            <p>{selectedSeries.description}</p>
            <p>{selectedSeries.year}</p>
            <img src={selectedSeries.img} alt={selectedSeries.title} />
            <button onClick={closedModalS}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
function NoMoviesResults() {
  return <p>No se ha encontrado resultado de su búsqueda</p>;
}

export function Serie({ series, error, loading }) {
  if (error) return <p className="error">{error}</p>;
  if (loading) return <p>Cargando Series...</p>;
  const hasSeries = series?.length >= 0;

  return hasSeries ? <ListofSerie series={series} /> : <NoMoviesResults />;
}
