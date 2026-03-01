function TareaItem({ tarea, index, onCompletar, onEliminar, onEditar, nueva }) {
  return (
    <li style={{
      textDecoration: tarea.completada ? "line-through" : "none",
      color: tarea.completada ? "#22c55e" : "#333",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px",
      borderRadius: "8px",
      background: nueva ? "#fefce8" : "white",
      border: "1px solid #e5e7eb",
      marginBottom: "6px",
      animation: nueva ? "slideIn 0.4s ease" : "none",
      transition: "all 0.3s ease"
    }}>
      <span style={{ flex: 1, textAlign: "left" }}>
        {tarea.editando ? (
          <input
            defaultValue={tarea.texto}
            onBlur={(e) => onEditar(index, e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onEditar(index, e.target.value)}
            autoFocus
            style={{ padding: "4px", borderRadius: "4px", border: "1px solid #ccc", width: "100%" }}
          />
        ) : (
          <>
            {tarea.texto}
            <small style={{ display: "block", color: "#999", fontSize: "0.75rem" }}>{tarea.fecha}</small>
          </>
        )}
      </span>
      <button onClick={() => onCompletar(index)} title="Completar">✔</button>
      <button onClick={() => onEditar(index, null)} title="Editar">✏️</button>
      <button onClick={() => onEliminar(index)} title="Eliminar">❌</button>
    </li>
  )
}

export default TareaItem
