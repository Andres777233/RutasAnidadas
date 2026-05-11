import { useNavigate } from "react-router-dom"

function About() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 20 }}>
      <h1>Página About</h1>
      <p>Llegaste aquí usando useNavigate</p>
      <button onClick={() => navigate("/")} style={{ padding: "10px 20px", fontSize: 16 }}>
        Volver al inicio
      </button>
    </div>
  )
}

export default About
