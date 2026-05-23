function Footer() {

  return (

    <footer className="bg-white border-t border-pink-100">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-3 gap-14">

        {/* MARCA */}
        <div>

          <h1 className="text-4xl font-black text-pink-400">
            Flowers Crochet 🌸
          </h1>

          <p className="text-gray-500 mt-6 leading-relaxed text-lg">

            Flores, amigurumis y accesorios tejidos
            personalizados hechos con amor 💖

          </p>

        </div>

        {/* INFORMACION */}
        <div>

          <h2 className="text-2xl font-bold text-[#5C4B51] mb-6">
            Información
          </h2>

          <ul className="space-y-4 text-gray-500 text-lg">

            <li>📦 Pedidos personalizados</li>

            <li>🚚 Envíos a todo Costa Rica</li>

            <li>💳 SINPE Móvil</li>

            <li>📲 Atención por WhatsApp</li>

          </ul>

        </div>

        {/* REDES */}
        <div>

          <h2 className="text-2xl font-bold text-[#5C4B51] mb-6">
            Redes Sociales
          </h2>

          <div className="flex gap-5 text-4xl">

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >

              📸

            </a>

            <a
              href="https://wa.me/50688115650"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >

              📲

            </a>

            <a
              href="https://tiktok.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >

              🎵

            </a>

          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-pink-100 py-6 text-center text-gray-400">

        © 2026 Flowers Crochet 🌸 Todos los derechos reservados.

      </div>

    </footer>

  )
}

export default Footer