import { useState } from "react"

const MAXIMO = 20

function Contador() {
  const [numero, setNumero] = useState(0)
  const [totalClics, setTotalClics] = useState(0)

  const registrarClic = () => setTotalClics(c => c + 1)

  const aumentar = () => {
    if (numero < MAXIMO) {
      setNumero(numero + 1)
      registrarClic()
    }
  }

  const disminuir = () => {
    if (numero > 0) {
      setNumero(numero - 1)
      registrarClic()
    }
  }

  const resetear = () => {
    setNumero(0)
    registrarClic()
  }

  const aleatorio = () => {
    const rand = Math.floor(Math.random() * 10) + 1
    const nuevo = Math.min(numero + rand, MAXIMO)
    setNumero(nuevo)
    registrarClic()
  }

  const getMensaje = () => {
    if (numero === 0) return { texto: "Sin iniciar", color: "#888" }
    if (numero <= 7) return { texto: "Bajo", color: "#22c55e" }
    if (numero <= 14) return { texto: "Medio", color: "#f59e0b" }
    if (numero < MAXIMO) return { texto: "Alto", color: "#ef4444" }
    return { texto: "Maximo alcanzado!", color: "#8b5cf6" }
  }

  const esPar = numero % 2 === 0
  const mensaje = getMensaje()

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        fontSize: "3rem",
        fontWeight: "bold",
        padding: "20px",
        borderRadius: "12px",
        border: "3px solid " + (esPar ? "#3b82f6" : "#f97316"),
        color: esPar ? "#3b82f6" : "#f97316",
        background: esPar ? "#eff6ff" : "#fff7ed",
        marginBottom: "10px",
        transition: "all 0.3s ease"
      }}>
        {numero}
        <div style={{ fontSize: "0.8rem", marginTop: "5px", color: "#888" }}>
          {esPar ? "Par" : "Impar"}
        </div>
      </div>

      <p style={{ color: mensaje.color, fontWeight: "bold", marginBottom: "10px" }}>
        {mensaje.texto}
      </p>

      <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "10px" }}>
        <button onClick={aumentar} disabled={numero >= MAXIMO}>+ Aumentar</button>
        <button onClick={disminuir} disabled={numero <= 0}>- Disminuir</button>
        <button onClick={resetear}>Resetear</button>
        <button onClick={aleatorio}>Aleatorio</button>
      </div>

      <p style={{ fontSize: "0.85rem", color: "#666" }}>
        Maximo: {MAXIMO} | Clics totales: <strong>{totalClics}</strong>
      </p>
    </div>
  )
}

export default Contador
