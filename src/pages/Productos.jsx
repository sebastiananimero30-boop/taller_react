import { useState } from "react"
import { products } from "../components/products"

const Productos = () => {
   
  const [productos] = useState(products)

  return (
    <div className="productos-container">
      <h1>Nuestros Productos</h1>
      <p className="productos-subtitle">Explora nuestra colección de motocicletas Yamaha</p>
      
      <div className="productos-grid">
        {productos.map((producto) => (
          <div key={producto.id} className="producto-card">
            {producto.image && (
              <img src={producto.image} alt={producto.name} className="producto-img" />
            )}
            <div className="producto-info">
              <h3>{producto.name}</h3>
              <p className="producto-category">Categoría: {producto.category}</p>
              <p className="producto-description">{producto.description.substring(0, 80)}...</p>
              <p className="producto-price">Precio: ${producto.price.toLocaleString('es-CO')}</p>
              <button className="btn-details">Ver Detalles</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Productos