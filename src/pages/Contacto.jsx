import { useState } from "react"

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Gracias ${formData.nombre}, tu mensaje ha sido enviado!`)
    setFormData({ nombre: "", email: "", mensaje: "" })
  }

  return (
    <div className="contacto-container">
      <h1>Contacto</h1>
      <p className="contacto-subtitle">¡Nos gustaría saber de ti!</p>

      <div className="contacto-content">
        <div className="contacto-info">
          <h3>Información de Contacto</h3>
          <div className="info-item">
            <strong> Ubicación:</strong>
            <p>Carrera 45 #23-45, Bogotá, Colombia</p>
          </div>
          <div className="info-item">
            <strong> Teléfono:</strong>
            <p>+57 1 2345 6789</p>
          </div>
          <div className="info-item">
            <strong> Email:</strong>
            <p>info@yamahastore.com</p>
          </div>
          <div className="info-item">
            <strong> Horario:</strong>
            <p>Lunes a Viernes: 9:00 AM - 6:00 PM<br/>Sábados: 10:00 AM - 4:00 PM</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contacto-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Tu nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje:</label>
            <textarea
              id="mensaje"
              name="mensaje"
              placeholder="Cuéntanos tu consulta..."
              rows="5"
              value={formData.mensaje}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-enviar">Enviar Mensaje</button>
        </form>
      </div>
    </div>
  )
}

export default Contacto