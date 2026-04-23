import { Homesito } from "./pages/Home";
import { Serie } from "./pages/Series";
import { Peliculas } from "./pages/Peliculas";
import { useServicios } from "./Hooks/useServicios";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";

function App() {
  const { series, peliculas, error, loading } = useServicios();

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homesito />} />
          <Route
            path="/series"
            element={<Serie series={series} error={error} loading={loading} />}
          />
          <Route
            path="/peliculas"
            element={
              <Peliculas
                peliculas={peliculas}
                error={error}
                loading={loading}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
