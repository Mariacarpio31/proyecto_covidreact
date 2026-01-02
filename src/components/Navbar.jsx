import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Inicio</Link> |{" "}
      <Link to="/noticias">Noticias</Link> |{" "}
      <Link to="/mortandad">Mortalidad</Link>
    </nav>
  );
}

export default Navbar;