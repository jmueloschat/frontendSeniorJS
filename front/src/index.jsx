import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import IntegrarNota from "./pages/IntegrarNota";
import ConsultarNota from "./pages/ConsultarNota";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/integrar-nota" element={<IntegrarNota />} />
      <Route path="/consultar-nota" element={<ConsultarNota />} />
    </Routes>
  </BrowserRouter>
);
