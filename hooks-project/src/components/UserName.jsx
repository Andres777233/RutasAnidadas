import { useState } from "react"

function UserName() {
  const [nombre, setNombre] = useState("")

  return (
    <div style={{ padding: 20, border: "1px solid #ccc", borderRadius: 8, marginBottom: 20 }}>
      <h2>useState - Nombre de usuario</h2>
      <input
        type="text"
        placeholder="Escribe tu nombre..."
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p>Hola, {nombre || "escribe algo arriba"}</p>
    </div>
  )
}

export default UserName
