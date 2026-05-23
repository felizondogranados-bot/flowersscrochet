import { Link } from "react-router-dom"
import { FaHeart } from "react-icons/fa"
import { motion } from "framer-motion"

import { useFavorites } from "../../context/FavoritesContext"

function ProductCard({ product }) {

  const { toggleFavorite, isFavorite } =
    useFavorites()

  const favorite =
    isFavorite(product.id)

  return (

    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[30px] overflow-hidden shadow-md hover:shadow-2xl transition-all"
    >

      {/* IMAGEN */}
      <div className="relative">

        <img
          src={product.imagen}
          alt={product.nombre}
          className="w-full h-72 object-cover"
        />

        {/* FAVORITO */}
        <button
          onClick={() => toggleFavorite(product)}
          className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
        >

          <FaHeart
            className={
              favorite
                ? "text-pink-500"
                : "text-gray-300"
            }
          />

        </button>

      </div>

      {/* INFO */}
      <div className="p-6 space-y-3">

        <span className="text-sm text-pink-400 font-medium">

          {product.categoria}

        </span>

        <h2 className="text-2xl font-bold text-[#5C4B51]">

          {product.nombre}

        </h2>

        <p className="text-gray-500">

          {product.descripcion ||
            "Diseño tejido personalizado aesthetic ✨"}

        </p>

        <div className="flex items-center justify-between pt-3">

          <span className="text-2xl font-bold text-pink-400">

            ₡{product.precio}

          </span>

          <Link
            to={`/producto/${product.id}`}
            className="bg-pink-400 hover:bg-pink-500 text-white px-5 py-3 rounded-full transition-all shadow-md hover:scale-105"
          >

            Ver más

          </Link>

        </div>

      </div>

    </motion.div>

  )
}

export default ProductCard