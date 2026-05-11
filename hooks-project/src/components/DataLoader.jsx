import { useState, useEffect } from "react"

function DataLoader() {
  const [datos, setDatos] = useState("Cargando...")

  useEffect(() => {
    console.log("El componente DataLoader se ha montado")

    const temporizador = setTimeout(() => {
      setDatos("Datos cargados correctamente")
      console.log("Simulación de carga completada")
    }, 3000)

    return () => clearTimeout(temporizador)
  }, [])

  return (
    <div style={{ padding: 20, border: "1px solid #ccc", borderRadius: 8, marginBottom: 20 }}>
      <h2>useEffect - Simular carga de datos</h2>
      <p>{datos}</p>
      <p>Abrí la consola del navegador para ver los mensajes</p>
    </div>
  )
}

export default DataLoader
