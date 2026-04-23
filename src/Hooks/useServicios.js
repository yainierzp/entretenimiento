import { useEffect, useState } from "react";

export function useServicios() {
  const [series, setSeries] = useState([]);
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(
          "https://raw.githubusercontent.com/StreamCo/react-coding-challenge/master/feed/sample.json",
        );

        if (!response.ok) {
          throw new Error(
            "Error al obtener datos",
          ); /*fetch no detecta errores HTTP automáticamente response.ok te permite controlarlos ,throw new Error activa tu catch,Evita bugs difíciles */
        }

        const json = await response.json();
        const filtered = json.entries
          ?.filter((item) => item.releaseYear >= 2010)
          .sort((a, b) => a.title.localeCompare(b.title))
          .slice(0, 20)
          .map((item) => ({
            id: crypto.randomUUID(), // usamos title como id
            title: item.title,
            year: item.releaseYear,
            img: item.images["Poster Art"]?.url,
            type: item.programType,
            description: item.description,
          }));

        const onlyPeliculas = filtered.filter((item) => {
          return item.type === "movie";
        });

        const onlySeries = filtered.filter((item) => {
          return item.type === "series";
        });

        setPeliculas(onlyPeliculas);
        setSeries(onlySeries);
      } catch (error) {
        console.error("Error cargando Datos", error);
        setError("error cargando los datos");
      } finally {
        setLoading(false); // 🔥 SIEMPRE se ejecuta
      }
    }
    getData();
  }, []);
  return { series, peliculas, error, loading };
}
