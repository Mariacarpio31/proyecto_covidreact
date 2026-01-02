import { Link } from "react-router-dom";

function Noticias() {
  return (
    <>
      <header>
        <section className="encabezado">
          <img
            className="img-encabezado"
            src="/img/logoEncabezado.gif"
            alt="Imagen no encontrada"
          />
          <h1>Noticias sobre COVID-19</h1>
        </section>

        <nav className="menu-navegacion">
          <Link to="#">Inicio</Link>
          <Link className="activo" to="/noticias">Noticias</Link>
          <Link to="/mortalidad">Mortandad</Link>
        </nav>
      </header>

      <main className="principal noticias">
        <section>
          <h2>Noticias la Unika</h2>

          <article className="noticia">
            <h3>Casos de COVID-19</h3>
            <img
              src="/img/imagennoticias.jpeg"
              alt="noticias"
              style={{ width: "100%", maxWidth: "600px" }}
            />
            <p>
              En Ecuador se registraron 999,837 casos confirmados por Covid-19
              [112 en las últimas 24 horas]. Además se registró 247,309 casos
              de Covid-19. Además de resultados alarmantes de 406 pruebas, de
              ellas fueron positivas el 27.6%. La tasa nacional acumulada de
              casos de Covid-19 es de 5,709.9 por cada 100,000 habitantes. Un
              total de 3'373,191 personas se realizaron pruebas PCR a nivel
              nacional. El Ministerio de Salud Pública informa que se realizan
              pruebas PCR sólo a casos sintomáticos y sus contactos. Ecuador
              ocupa el penúltimo lugar en Sudamérica en realizar pruebas para
              diagnosticar Covid-19 a la población [192,637 pruebas por cada
              millón de habitantes].
            </p>
            <Link to="#">Leer más</Link>
          </article>

          <article className="noticia">
            <h3>
              Sanidad y autonomías recomiendan desde el uso de mascarillas al
              teletrabajo para frenar la expansión de la gripe y la covid
            </h3>
            <img
              src="/img/imagemascarilla.jpg"
              alt="noticias"
              style={{ width: "100%", maxWidth: "600px" }}
            />
            <p>
              El Ministerio de Sanidad y comunidades autónomas recomiendan
              desde el teletrabajo al uso de la mascarilla quirúrgica para
              frenar la expansión de la gripe y la covid entre la población.
              La Comisión de Salud Pública aprobó el Documento Marco de
              Recomendaciones para el control de las Infecciones Respiratorias
              Agudas (IRAs), que servirá para mejorar la respuesta ante la
              epidemia estacional de virus respiratorios durante la temporada
              2025-2026.
            </p>
            <Link to="#">Leer más</Link>
          </article>
        </section>
      </main>

      <footer>
        <nav>
          <Link to="#">Inicio</Link> |{" "}
          <Link className="activo" to="/noticias">Noticias</Link> |{" "}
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

export default Noticias;