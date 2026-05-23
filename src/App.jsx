import { Routes, Route } from "react-router-dom"

import Navbar from "./components/layout/Navbar"

import Home from "./pages/Home"
import Catalog from "./pages/Catalog"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart"
import Favorites from "./pages/Favorites"

function App() {
  return (
    <div className="min-h-screen bg-[#FFF7F8]">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/producto/:id" element={<ProductDetail />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/favoritos" element={<Favorites />} />
      </Routes>

    </div>
  )
}

export default App