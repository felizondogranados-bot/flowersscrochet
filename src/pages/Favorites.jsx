import { Link } from "react-router-dom"

import { useFavorites } from "../context/FavoritesContext"

function Favorites() {

  const { favorites } = useFavorites()

  return (
    <section className="min-h-screen px-6 py-16">

      <h1 className="text-5xl font-black text-[#5C4B51] mb-10">
        Tus Favoritos 💖
      </h1>

      {favorites.length === 0 ? (

        <p className="text-gray-500 text-lg">
          No tienes favoritos aún 🌸
        </p>

      ) : (

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {favorites.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-[30px] overflow-hidden shadow-md"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-6 space-y-3">

                <span className="text-sm text-pink-400 font-medium">
                  {product.category}
                </span>

                <h2 className="text-2xl font-bold text-[#5C4B51]">
                  {product.name}
                </h2>

                <p className="text-pink-400 text-2xl font-bold">
                  ₡{product.price}
                </p>

                <Link
                  to={`/producto/${product.id}`}
                  className="block text-center bg-pink-400 hover:bg-pink-500 text-white px-5 py-3 rounded-full transition-all shadow-md"
                >
                  Ver producto
                </Link>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  )
}

export default Favorites