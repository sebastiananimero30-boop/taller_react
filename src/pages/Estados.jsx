import { useState } from "react"
import Card from "../components/Card"
import Contador from "../components/Contador"
import Formulario from "../components/Formulario"
import ListaTareas from "../components/ListaTareas"

const Estados = () => {
  const [modoOscuro, setModoOscuro] = useState(false)

  return (
    <div style={{
      minHeight: "100vh",
      background: modoOscuro ? "#1e1e2e" : "#f1f5f9",
      color: modoOscuro ? "#e2e8f0" : "#1e293b",
      transition: "all 0.4s ease",
      padding: "2rem"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1200px", margin: "0 auto 2rem" }}>
        <div>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Uso de Estados en React</h1>
          <p style={{ color: modoOscuro ? "#94a3b8" : "#64748b" }}>Ejemplos interactivos del manejo de estado con useState</p>
        </div>
        <button
          onClick={() => setModoOscuro(!modoOscuro)}
          style={{
            padding: "10px 20px",
            borderRadius: "30px",
            background: modoOscuro ? "#f59e0b" : "#1e293b",
            color: modoOscuro ? "#1e1e2e" : "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "1rem"
          }}
        >
          {modoOscuro ? "Modo Claro" : "Modo Oscuro"}
        </button>
      </div>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "2rem",
        justifyContent: "center",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <div style={{
          background: modoOscuro ? "#2d2d3f" : "white",
          borderRadius: "12px",
          padding: "1.5rem",
          minWidth: "320px",
          maxWidth: "400px",
          flex: 1,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ marginBottom: "1rem", color: modoOscuro ? "#e2e8f0" : "#1e293b" }}>Contador</h2>
          <Contador />
        </div>

        <div style={{
          background: modoOscuro ? "#2d2d3f" : "white",
          borderRadius: "12px",
          padding: "1.5rem",
          minWidth: "320px",
          maxWidth: "400px",
          flex: 1,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ marginBottom: "1rem", color: modoOscuro ? "#e2e8f0" : "#1e293b" }}>Formulario</h2>
          <Formulario />
        </div>

        <div style={{
          background: modoOscuro ? "#2d2d3f" : "white",
          borderRadius: "12px",
          padding: "1.5rem",
          minWidth: "320px",
          maxWidth: "500px",
          flex: 1,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}>
          <h2 style={{ marginBottom: "1rem", color: modoOscuro ? "#e2e8f0" : "#1e293b" }}>Lista de Tareas</h2>
          <ListaTareas />
        </div>
      </div>
    </div>
  )
}

export default Estados
