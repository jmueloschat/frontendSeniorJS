import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>🏠 Página Inicial</h1>
      <nav className="menu">
        <Link to="/integrar-nota">Integrar Nota</Link>
        <Link to="/consultar-nota">Consultar Nota</Link>
      </nav>
    </div>
  );
}

export default Home;
