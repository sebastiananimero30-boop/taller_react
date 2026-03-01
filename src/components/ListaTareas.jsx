import { useState, useEffect } from "react"
import TareaItem from "./TareaItem"

function ListaTareas() {
  const [tarea, setTarea] = useState("")
  const [tareas, setTareas] = useState([])
  const [visible, setVisible] = useState(true)
  const [filtro, setFiltro] = useState("todas")
  const [loading, setLoading] = useState(false)
  const [nuevaIndex, setNuevaIndex] = useState(null)
 
  useEffect(() => {
    const pendientes = tareas.filter(t => !t.completada).length
    if (tareas.length === 0) {
      document.title = "Lista de Tareas"
    } else {
      document.title = pendientes > 0 ? "(" + pendientes + " pendientes) Lista de Tareas" : "Lista de Tareas - Todo completado!"
    }
    return () => { document.title = "React App" }
  }, [tareas])

  const agregarTarea = () => {
    if (tarea.trim() === "") {
      alert("No puedes agregar una tarea vacia")
      return
    }
    setLoading(true)
    setTimeout(() => {
      const nuevaTarea = {
        texto: tarea.toUpperCase(),
        fecha: new Date().toLocaleDateString(),
        completada: false,
        editando: false
      }
      setTareas(prev => {
        setNuevaIndex(prev.length)
        setTimeout(() => setNuevaIndex(null), 600)
        return [...prev, nuevaTarea]
      })
      setTarea("")
      setLoading(false)
    }, 800)
  }

  const eliminarTarea = (index) => {
    setTareas(tareas.filter((_, i) => i !== index))
  }

  const borrarTodas = () => setTareas([])

  const completarTarea = (index) => {
    const copia = [...tareas]
    copia[index].completada = !copia[index].completada
    setTareas(copia)
  }

  const marcarTodas = () => {
    setTareas(tareas.map(t => ({ ...t, completada: true })))
  }

  const ordenarAlfabetico = () => {
    const copia = [...tareas].sort((a, b) => a.texto.localeCompare(b.texto))
    setTareas(copia)
  }

  const editarTarea = (index, nuevoTexto) => {
    const copia = [...tareas]
    if (nuevoTexto === null) {
      copia[index].editando = !copia[index].editando
    } else {
      copia[index].texto = nuevoTexto.toUpperCase()
      copia[index].editando = false
    }
    setTareas(copia)
  }

  const tareasCompletadas = tareas.filter(t => t.completada).length

  const tareasFiltradas = tareas.filter(t => {
    if (filtro === "completadas") return t.completada
    if (filtro === "pendientes") return !t.completada
    return true
  })

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <input
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && agregarTarea()}
          placeholder="Escribe una tarea"
          style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button onClick={agregarTarea} disabled={tarea.trim() === "" || loading}>
          {loading ? "..." : "Agregar"}
        </button>
      </div>

      {loading && (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center", marginBottom: "10px" }}>
          <div style={{
            width: "18px", height: "18px",
            border: "3px solid #e5e7eb",
            borderTop: "3px solid #3b82f6",
            borderRadius: "50%",
            animation: "spin 0.7s linear infinite"
          }} />
          <span style={{ fontSize: "0.85rem", color: "#666" }}>Agregando tarea...</span>
        </div>
      )}

      <div style={{ display: "flex", gap: "6px", justifyContent: "center", flexWrap: "wrap", marginBottom: "10px" }}>
        <button onClick={borrarTodas} disabled={tareas.length === 0}>Borrar todas</button>
        <button onClick={marcarTodas} disabled={tareas.length === 0}>Marcar todas</button>
        <button onClick={ordenarAlfabetico} disabled={tareas.length === 0}>Ordenar A-Z</button>
        <button onClick={() => setVisible(!visible)}>{visible ? "Ocultar lista" : "Mostrar lista"}</button>
      </div>

      <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "10px" }}>
        {["todas", "pendientes", "completadas"].map(f => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            style={{
              background: filtro === f ? "#3b82f6" : "#e5e7eb",
              color: filtro === f ? "white" : "#333",
              padding: "4px 12px",
              fontSize: "0.85rem"
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "8px" }}>
        Total: {tareas.length} | Completadas: {tareasCompletadas} | Pendientes: {tareas.length - tareasCompletadas}
      </p>

      {visible && (
        tareas.length === 0 ? (
          <p style={{ color: "#999" }}>No hay tareas pendientes</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, maxHeight: "300px", overflowY: "auto" }}>
            {tareasFiltradas.map((t, index) => (
              <TareaItem
                key={index}
                tarea={t}
                index={tareas.indexOf(t)}
                onCompletar={completarTarea}
                onEliminar={eliminarTarea}
                onEditar={editarTarea}
                nueva={tareas.indexOf(t) === nuevaIndex}
              />
            ))}
          </ul>
        )
      )}
    </div>
  )
}

export default ListaTareas
