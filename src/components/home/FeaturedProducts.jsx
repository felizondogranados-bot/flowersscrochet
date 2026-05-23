import products from "../../data/products"

import ProductCard from "../products/ProductCard"

function FeaturedProducts() {

  // SOLO 4 PRODUCTOS
  const featured = products.slice(0, 4)

  return (

    <section className="bg-[#FFF7F8] px-6 md:px-10 py-24">

      {/* TITULO */}
      <div className="text-center mb-16">

        <h1 className="text-5xl font-black text-[#5C4B51]">
          Productos Destacados 🌸
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Nuestros favoritos handmade más adorables 💖
        </p>

      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {featured.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>

  )
}

export default FeaturedProducts