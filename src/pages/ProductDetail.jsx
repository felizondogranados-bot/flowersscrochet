import { useParams } from "react-router-dom"
import { useState } from "react"

import { useCart } from "../context/CartContext"

import products from "../data/products"

function ProductDetail() {

  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const { addToCart } = useCart()

  // COLOR
  const [selectedColor, setSelectedColor] =
    useState(
      product.colores?.[0] || "#ffc0cb"
    )

  // DECORACION
  const [selectedDecoration, setSelectedDecoration] =
    useState("")

  // CANTIDAD
  const [quantity, setQuantity] =
    useState(1)

  // TEXTO
  const [customText, setCustomText] =
    useState("")

  // MENSAJE
  const [addedMessage, setAddedMessage] =
    useState(false)

  // AGREGAR
  const handleAddToCart = () => {

    addToCart({

      id: product.id,

      nombre: product.nombre,

      imagen: product.imagen,

      precio: product.precio,

      categoria: product.categoria,

      quantity: Number(quantity),

      selectedColor,

      selectedDecoration,

      customText,

    })

    // MENSAJE
    setAddedMessage(true)

    // OCULTAR
    setTimeout(() => {

      setAddedMessage(false)

    }, 3000)

  }

  return (

    <section className="min-h-screen bg-[#FFF7F8] px-6 py-16">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* IMAGEN */}
        <div>

          <img
            src={product.imagen}
            alt={product.nombre}
            className="w-full rounded-[40px] shadow-2xl"
          />

        </div>

        {/* INFO */}
        <div className="space-y-8">

          {/* CATEGORIA */}
          <span className="bg-pink-100 text-pink-500 px-4 py-2 rounded-full text-sm">

            {product.categoria}

          </span>

          {/* TITULO */}
          <h1 className="text-5xl font-black text-[#5C4B51]">

            {product.nombre}

          </h1>

          {/* DESCRIPCION */}
          <p className="text-gray-500 text-lg leading-relaxed">

            {product.descripcion ||
              "Hermoso producto tejido personalizado hecho con amor 💖"}

          </p>

          {/* PRECIO */}
          <h2 className="text-4xl font-bold text-pink-400">

            ₡{product.precio}

          </h2>

          {/* COLORES */}
          {product.colores && (

            <div className="space-y-3">

              <h3 className="font-semibold text-[#5C4B51]">

                Color principal

              </h3>

              <div className="flex gap-4 flex-wrap">

                {product.colores.map((color) => (

                  color === "Personalizado"

                    ? (

                      <button
                        key={color}
                        onClick={() =>
                          setSelectedColor(color)
                        }
                        className={`px-4 py-2 rounded-full border transition ${
                          selectedColor === color
                            ? "bg-pink-400 text-white border-pink-400"
                            : "bg-white border-pink-200 text-gray-500"
                        }`}
                      >

                        Personalizado ✨

                      </button>

                    )

                    : (

                      <button
                        key={color}
                        onClick={() =>
                          setSelectedColor(color)
                        }
                        className={`w-10 h-10 rounded-full border-4 transition ${
                          selectedColor === color
                            ? "border-pink-400 scale-110"
                            : "border-white"
                        }`}
                        style={{
                          backgroundColor: color
                        }}
                      />

                    )

                ))}

              </div>

            </div>

          )}

          {/* DECORACION */}
          <div className="space-y-3">

            <h3 className="font-semibold text-[#5C4B51]">

              Decoración

            </h3>

            <input
              type="text"
              placeholder="Ejemplo: moño, perlas, lazo..."
              value={selectedDecoration}
              onChange={(e) =>
                setSelectedDecoration(
                  e.target.value
                )
              }
              className="w-full p-4 rounded-2xl border border-pink-200 bg-pink-50 outline-none"
            />

          </div>

          {/* PERSONALIZACION */}
          {product.personalizable && (

            <div className="space-y-3">

              <h3 className="font-semibold text-[#5C4B51]">

                Detalles personalizados

              </h3>

              <textarea
                placeholder="Escribe aquí ideas, colores, nombres o detalles 🌸"
                value={customText}
                onChange={(e) =>
                  setCustomText(
                    e.target.value
                  )
                }
                className="w-full h-32 p-4 rounded-2xl border border-pink-200 bg-pink-50 outline-none resize-none"
              />

            </div>

          )}

          {/* SUBIR IMAGEN */}
          {product.subirImagen && (

            <div className="space-y-3">

              <h3 className="font-semibold text-[#5C4B51]">

                Imagen de referencia

              </h3>

              <input
                type="file"
                className="w-full p-4 rounded-2xl border border-pink-200 bg-pink-50"
              />

            </div>

          )}

          {/* CANTIDAD */}
          <div className="space-y-3">

            <h3 className="font-semibold text-[#5C4B51]">

              Cantidad

            </h3>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value
                )
              }
              className="w-24 p-3 rounded-xl border border-pink-200 bg-pink-50 outline-none"
            />

          </div>

          {/* BOTON */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-pink-400 hover:bg-pink-500 text-white py-5 rounded-full shadow-lg transition-all hover:scale-[1.02]"
          >

            Añadir al carrito 🛒

          </button>

          {/* MENSAJE */}
          {addedMessage && (

            <p className="text-pink-500 text-center font-medium animate-pulse">

              Producto agregado al carrito 🌸

            </p>

          )}

        </div>

      </div>

    </section>

  )
}

export default ProductDetail