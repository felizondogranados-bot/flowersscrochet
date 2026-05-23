function OrderInfo() {

  const info = [

    {
      titulo: "💳 Métodos de Pago",
      descripcion:
        "Aceptamos SINPE Móvil y transferencias bancarias.",
    },

    {
      titulo: "🚚 Envíos",
      descripcion:
        "Realizamos envíos a todo Costa Rica.",
    },

    {
      titulo: "🌸 Pedidos Personalizados",
      descripcion:
        "Puedes solicitar colores y diseños especiales.",
    },

    {
      titulo: "⏰ Tiempo de Entrega",
      descripcion:
        "Los pedidos tardan entre 3 y 7 días hábiles.",
    },

  ]

  return (

    <section className="bg-pink-50 px-6 md:px-10 py-24">

      {/* TITULO */}
      <div className="text-center mb-16">

        <h1 className="text-5xl font-black text-[#5C4B51]">
          Información de Pedidos 🌸
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Todo lo que necesitas saber sobre nuestros pedidos 💖
        </p>

      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {info.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-[35px] p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
          >

            <h2 className="text-2xl font-bold text-pink-500 mb-4">
              {item.titulo}
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {item.descripcion}
            </p>

          </div>

        ))}

      </div>

    </section>

  )
}

export default OrderInfo