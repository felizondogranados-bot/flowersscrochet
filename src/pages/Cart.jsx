// ===============================
// IMPORTACIONES
// ===============================

import { useCart } from "../context/CartContext"


// ===============================
// COMPONENTE CART
// ===============================

function Cart() {

  // ===============================
  // CONTEXT
  // ===============================

  const {

    cartItems,

    removeFromCart,

  } = useCart()


  // ===============================
  // TOTAL
  // ===============================

  const total = cartItems.reduce(

    (acc, item) =>

      acc + (
        item.precio *
        item.quantity
      ),

    0

  )


  // ===============================
  // WHATSAPP
  // ===============================

  const handleWhatsApp = () => {

    let message =
      "🌸 *Flowers Crochet* 🌸%0A%0A"

    cartItems.forEach((item, index) => {

      message +=
        `✨ *Producto ${index + 1}*%0A`

      message +=
        `🧶 ${item.nombre}%0A`

      message +=
        `💖 Color: ${item.selectedColor}%0A`

      message +=
        `🎀 Decoración: ${item.selectedDecoration || "No especificada"}%0A`

      message +=
        `🔢 Cantidad: ${item.quantity}%0A`

      message +=
        `💰 Precio: ₡${item.precio}%0A`

      if (item.customText) {

        message +=
          `📝 Notas: ${item.customText}%0A`

      }

      message += "%0A"

    })

    message +=
      `🌸 *TOTAL:* ₡${total}`

    window.open(

      `https://wa.me/50688115650?text=${message}`,

      "_blank"

    )

  }


  // ===============================
  // RETURN
  // ===============================

  return (

    <section className="min-h-screen bg-[#FFF7F8] px-6 py-16">

      {/* TITULO */}
      <h1 className="text-5xl font-black text-[#5C4B51] mb-14">

        Tu Carrito 🛒

      </h1>


      {/* CARRITO VACIO */}
      {cartItems.length === 0 ? (

        <div className="bg-white rounded-[35px] p-14 shadow-md text-center">

          <h2 className="text-3xl font-bold text-[#5C4B51]">

            Tu carrito está vacío 🌸

          </h2>

        </div>

      ) : (

        <div className="grid lg:grid-cols-[2fr_1fr] gap-10">


          {/* PRODUCTOS */}
          <div className="space-y-8">

            {cartItems.map((item, index) => (

              <div

                key={index}

                className="bg-white rounded-[35px] p-8 shadow-md flex flex-col md:flex-row gap-8 items-center"

              >

                {/* IMAGEN */}
                <img

                  src={item.imagen}

                  alt={item.nombre}

                  className="w-40 h-40 object-cover rounded-[25px]"

                />


                {/* INFO */}
                <div className="flex-1 space-y-3">

                  <h2 className="text-3xl font-bold text-[#5C4B51]">

                    {item.nombre}

                  </h2>

                  <p className="text-gray-500">

                    Color:

                    <span className="ml-2">

                      {item.selectedColor}

                    </span>

                  </p>

                  <p className="text-gray-500">

                    Decoración:

                    <span className="ml-2">

                      {item.selectedDecoration || "No especificada"}

                    </span>

                  </p>

                  <p className="text-gray-500">

                    Cantidad:

                    <span className="ml-2 font-semibold">

                      {item.quantity}

                    </span>

                  </p>

                  {/* NOTAS */}
                  {item.customText && (

                    <p className="text-gray-500">

                      Notas:

                      <span className="ml-2">

                        {item.customText}

                      </span>

                    </p>

                  )}

                  {/* PRECIO */}
                  <h3 className="text-3xl font-bold text-pink-400">

                    ₡{
                      item.precio *
                      item.quantity
                    }

                  </h3>

                </div>


                {/* ELIMINAR */}
                <button

                  onClick={() =>
                    removeFromCart(index)
                  }

                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full shadow-lg transition-all hover:scale-105"

                >

                  Eliminar

                </button>

              </div>

            ))}

          </div>


          {/* RESUMEN */}
          <div className="bg-white rounded-[35px] p-10 shadow-md h-fit sticky top-28">

            <h2 className="text-5xl font-black text-[#5C4B51] mb-10">

              Resumen 🌸

            </h2>

            <div className="space-y-6">

              <div className="flex justify-between text-gray-500 text-xl">

                <span>Productos</span>

                <span>{cartItems.length}</span>

              </div>

              <hr className="border-pink-100" />

              <div className="flex justify-between text-3xl font-bold text-[#5C4B51]">

                <span>Total</span>

                <span>

                  ₡{total}

                </span>

              </div>

            </div>


            {/* BOTON WHATSAPP */}
            <button

              onClick={handleWhatsApp}

              className="w-full mt-10 bg-green-500 hover:bg-green-600 text-white py-5 rounded-full text-xl shadow-lg transition-all hover:scale-[1.02]"

            >

              Finalizar pedido por WhatsApp 📲

            </button>

          </div>

        </div>

      )}

    </section>

  )
}


// ===============================
// EXPORTACION
// ===============================

export default Cart