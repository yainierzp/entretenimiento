import "../estilos/Header.css";
export function Homesito() {
  return (
    <>
      <div className="headercontiene">
        <div className="delheader1">
          <h1>DEMO Streaming</h1>
          <div className="derecha">
            <div className="inter">
              <a href="">Log in</a>
            </div>
            <div className="delb">
              <button>Start your free trial</button>
            </div>
          </div>
        </div>
        <div className="delheader2">
          <h2>Popular Titles</h2>
        </div>

        <div className="bloques">
          <div className="conserie">
            <div className="serie">
              <h1>SERIES</h1>
            </div>

            <a href="/series">Popular Series</a>
          </div>

          <div className="conpeliculas">
            <div className="peliculas">
              <h1>PELICULAS</h1>
            </div>
            <a href="/peliculas">Popular Peliculas</a>
          </div>
        </div>
      </div>
    </>
  );
}
