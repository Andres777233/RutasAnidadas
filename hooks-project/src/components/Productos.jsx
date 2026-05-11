import { Link, Outlet } from "react-router-dom"
import "./Productos.css"

function Productos() {
  return (
    <main className="page">
      <h2>Productos</h2>
      <p>Explora nuestra colección de productos deportivos.</p>
      <nav className="page-nav">
        <Link to="hombre">Hombre</Link>
        <Link to="mujer">Mujer</Link>
      </nav>
      <Outlet />
    </main>
  )
}

export default Productos
