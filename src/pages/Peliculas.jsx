import "../estilos/Peliculas.css";
import { useState } from "react";
function ListofPeliculas({ peliculas }) {
  const [selectedPelicula, setselectedPelicula] = useState(null);

  const openModal = (pelicula) => {
    setselectedPelicula(pelicula);
  };
  const closedModal = () => {
    setselectedPelicula(null);
  };

  return (
    <div className="cajaPelicula">
      <h1>Lista de Peliculas</h1>
      <div className="linkHome">
        <a href="/">Ir a Home</a>
      </div>

      <div className="volver">
        <a href="/series">Popular Series</a>
      </div>
      <ul className="gallery">
        {peliculas.map((pelicula) => (
          <li key={pelicula.id} className="card">
            <img src={pelicula.img} alt={pelicula.title} />
            <h3
              onClick={() => {
                openModal(pelicula);
              }}
            >
              {pelicula.title}
            </h3>
            <p> {pelicula.year}</p>
          </li>
        ))}
      </ul>

      {selectedPelicula && (
        <div className="modal-overlay" onClick={closedModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedPelicula.title}</h2>
            <p>{selectedPelicula.description}</p>
            <p>{selectedPelicula.year}</p>
            <img src={selectedPelicula.img} alt={selectedPelicula.title} />
            <button onClick={closedModal}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
function NoPeliculasResults() {
  return <p>No se ha encontrado esultado de su búsqueda</p>;
}

export function Peliculas({ peliculas, error, loading }) {
  if (error) return <p className="error">{error}</p>;
  if (loading) return <p>Cargando Películas...</p>;
  const hasPeliculas = peliculas?.length > 0;

  return hasPeliculas ? (
    <ListofPeliculas peliculas={peliculas} error={error} loading={loading} />
  ) : (
    <NoPeliculasResults />
  );
}
