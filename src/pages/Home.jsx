import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h1>Bienvenido al Sistema de Gestión</h1>
        <p className="home-subtitle">
          Administra productos y categorías con microservicios
        </p>
        
        <div className="home-cards">
          <Link to="/categorias" className="home-card">
            <div className="card-icon">📁</div>
            <h2>Categorías</h2>
            <p>Gestiona las categorías de productos</p>
          </Link>
          
          <Link to="/productos" className="home-card">
            <div className="card-icon">📦</div>
            <h2>Productos</h2>
            <p>Administra el catálogo de productos</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
