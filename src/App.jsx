import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Noticias from "./pages/Noticias";
import Mortandad from "./pages/Mortalidad"; // Nombre del archivo corregido

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/mortalidad" element={<Mortandad />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;