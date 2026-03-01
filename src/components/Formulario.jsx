import { useState, useEffect } from "react"

const MAX_CHARS = 30

function Formulario() {
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [enviado, setEnviado] = useState(false)

  const handleEnviar = () => {
    if (nombre.trim() === "" || apellido.trim() === "") return
    setEnviado(true)
    setTimeout(() => setEnviado(false), 3000)
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ marginBottom: "15px" }}>Manejo de Input</h2>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          maxLength={MAX_CHARS}
          onChange={(e) => setNombre(e.target.value)}
          style={{ display: "block", margin: "0 auto 4px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc", width: "100%" }}
        />
        <small style={{ color: nombre.length >= MAX_CHARS ? "red" : "#888" }}>
          {nombre.length}/{MAX_CHARS} caracteres
        </small>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Escribe tu apellido"
          value={apellido}
          maxLength={MAX_CHARS}
          onChange={(e) => setApellido(e.target.value)}
          style={{ display: "block", margin: "0 auto 4px", padding: "8px", borderRadius: "6px", border: "1px solid #ccc", width: "100%" }}
        />
        <small style={{ color: apellido.length >= MAX_CHARS ? "red" : "#888" }}>
          {apellido.length}/{MAX_CHARS} caracteres
        </small>
      </div>

      <button
        onClick={handleEnviar}
        disabled={nombre.trim() === "" || apellido.trim() === ""}
        style={{ marginBottom: "10px" }}
      >
        Enviar
      </button>

      {enviado && (
        <p style={{
          color: "white",
          background: "#22c55e",
          padding: "8px 16px",
          borderRadius: "8px",
          fontWeight: "bold",
          animation: "fadeIn 0.3s ease"
        }}>
          Datos enviados con exito!
        </p>
      )}

      {(nombre || apellido) && !enviado && (
        <h3 style={{ marginTop: "10px" }}>Hola {nombre} {apellido}</h3>
      )}
    </div>
  )
}

export default Formulario
