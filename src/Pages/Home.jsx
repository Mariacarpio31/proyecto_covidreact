import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <header>
        <section className="encabezado">
          <img
            className="img-encabezado"
            src="/img/logoEncabezado.gif"
            alt="Imagen no encontrada"
          />
          <h1>Impacto del covid en la sociedad</h1>
        </section>

        <nav className="menu-navegacion">
          <Link className="activo" to="#">Inicio</Link>
          <Link to="/noticias">Noticias</Link>
          <Link to="/mortalidad">Mortandad</Link>
        </nav>
      </header>

      <main className="principal">
        <section>
          <h2>Introducción</h2>
          <p>
            La pandemia de COVID-19 ha transformado radicalmente distintos
            aspectos de la sociedad: la salud pública, la economía, la educación
            y la interacción social.
          </p>
        </section>

        <video controls width="100%">
          <source
            src="/video/Casos Covid en Ecuador  Visión 360.webm"
            type="video/webm"
          />
          Tu navegador no soporta el video
        </video>
      </main>

      <footer>
        <nav>
          <Link className="activo" to="#">Inicio</Link> |{" "}
          <Link to="/noticias">Noticias</Link> |{" "}
          <Link to="/mortalidad">Mortandad</Link>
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

export default Home;