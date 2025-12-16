import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>Página no encontrada</h1>

      <p>La ruta que intentas visitar no existe.</p>

      <Link to="/">Volver al inicio</Link>
    </div>
  );
}

export default NotFound;
