import { useState } from "react"

import products from "../data/products"

import ProductCard from "../components/products/ProductCard"

function Catalog() {

  const [search, setSearch] =
    useState("")

  const [selectedCategory, setSelectedCategory] =
    useState("Todos")

  // CATEGORIAS
  const categories = [

    "Todos",

    "Flores",

    "Ramos",

    "Amigurumis",

    "Llaveros",

    "Accesorios",

  ]

  // FILTRADO
  const filteredProducts =
    products.filter((product) => {

      const matchesSearch =
        product.nombre
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === "Todos"
          ? true
          : product.categoria === selectedCategory

      return (
        matchesSearch &&
        matchesCategory
      )

    })

  return (

    <section className="min-h-screen bg-[#FFF7F8] px-6 py-16">

      {/* TITULO */}
      <div className="text-center mb-14">

        <h1 className="text-5xl font-black text-[#5C4B51]">

          Nuestro Catálogo 🌸

        </h1>

        <p className="text-gray-500 mt-4 text-lg">

          Productos tejidos personalizados hechos con amor 💖

        </p>

      </div>

      {/* BUSCADOR */}
      <div className="max-w-xl mx-auto mb-10">

        <input
          type="text"
          placeholder="Buscar productos 🌸"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full p-5 rounded-full border border-pink-200 bg-white shadow-sm outline-none focus:ring-4 focus:ring-pink-100"
        />

      </div>

      {/* CATEGORIAS */}
      <div className="flex flex-wrap justify-center gap-4 mb-14">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() =>
              setSelectedCategory(category)
            }
            className={`px-6 py-3 rounded-full transition-all shadow-sm ${
              selectedCategory === category
                ? "bg-pink-400 text-white"
                : "bg-white text-gray-500"
            }`}
          >

            {category}

          </button>

        ))}

      </div>

      {/* PRODUCTOS */}
      {filteredProducts.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-3xl font-bold text-[#5C4B51]">

            No se encontraron productos 🌸

          </h2>

        </div>

      ) : (

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      )}

    </section>

  )
}

export default Catalog