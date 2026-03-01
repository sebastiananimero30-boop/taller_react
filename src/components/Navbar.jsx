import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "15px" }}>Inicio</Link>
      <Link to="/productos" style={{ marginRight: "15px" }}>Productos</Link>
      <Link to="/contacto" style={{ marginRight: "15px" }}>Contacto</Link>
      <Link to="/estados">Estados</Link>
    </nav>
  )
}

export default Navbar