import { Routes, Route, Outlet } from "react-router-dom"
import Navbar from "./components/Navbar"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./components/Home"
import Productos from "./components/Productos"
import Contacto from "./components/Contacto"
import Hombre from "./components/Hombre"
import Mujer from "./components/Mujer"

function Layout() {
  return (
    <>
      <Header />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="productos" element={<Productos />}>
          <Route path="hombre" element={<Hombre />} />
          <Route path="mujer" element={<Mujer />} />
        </Route>
        <Route path="contacto" element={<Contacto />} />
      </Route>
    </Routes>
  )
}

export default App
