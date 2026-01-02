import { Link } from "react-router-dom"; 

function Mortalidad() {
  return (
    <>
      <header>
        <section className="encabezado">
          <img
            className="img-encabezado"
            src="/img/logoEncabezado.gif"
            alt="Imagen no encontrada"
          />
          <h1>Mortalidad Covid-19 en Ecuador</h1>
        </section>

        <nav className="menu-navegacion">
          <Link to="/">Inicio</Link>
          <Link to="/noticias">Noticias</Link>
          <Link className="activo" to="/mortalidad">
            Mortandad
          </Link>
        </nav>
      </header>

      <main className="principal mortandad">
        <section>
          <h2>Estadísticas de fallecidos</h2>
          <p>
            Ecuador, en el período de enero 2020 a octubre 2022, acumuló un
            exceso total de muertes de 98.915. En el año 2020, el exceso de
            mortalidad fue mayor a 46.374, siendo el mes de abril el valor más
            alto de 15.484. En el año 2021, el exceso de muertes fue de 35.859,
            siendo abril el mes con mayor exceso de 7.330. Y el año 2022 el
            exceso de mortalidad fue de 16.682, el mes con mayor exceso fue
            enero con 4.204.
          </p>

          <p>
            El COVID-19 ha afectado a miles de personas en Ecuador.{" "}
            <Link to="#">Leer más</Link>
          </p>

          <img
            src="/img/imagenhospitales.webp"
            alt="Hospitales"
            style={{ width: "100%", maxWidth: "600px" }}
          />
        </section>

        <section>
          <h3>
            Exceso de mortalidad durante la pandemia de COVID-19 en Ecuador
          </h3>
          <p>
            Análisis espacio temporal del exceso de mortalidad durante la
            pandemia de COVID-19 en Ecuador.
          </p>

          <h3>Resumen</h3>
          <p>
            La pandemia de COVID-19 causó una elevada mortalidad en el mundo y
            en el Ecuador. Esta investigación se propuso analizar el exceso de
            mortalidad debido a la pandemia. <Link to="#">Leer más</Link>
          </p>

          <img
            src="/img/graficoMortandad.png"
            alt="Gráfico de mortalidad"
            style={{ width: "100%", maxWidth: "600px" }}
          />
        </section>
      </main>

      <footer>
        <nav>
          <Link to="/">Inicio</Link> | <Link to="/noticias">Noticias</Link> |{" "}
          <Link className="activo" to="/mortalidad">
            Mortandad
          </Link>
        </nav>

        <section className="propaganda">
          <img
            src="/img/propagandaFooter.png"
            alt="Propaganda del sitio"
          />
        </section>

        <p>
          © 2025 COVID-19 y su impacto en la sociedad. Todos los derechos
          reservados.
        </p>
      </footer>
    </>
  );
}

export default Mortalidad;