// ===============================
// IMPORTACIONES
// ===============================

import { Link } from "react-router-dom"

import { motion } from "framer-motion"

import { Swiper, SwiperSlide } from "swiper/react"

import {
  Navigation,
  Autoplay,
} from "swiper/modules"

// ===============================
// ESTILOS SWIPER
// ===============================

import "swiper/css"
import "swiper/css/navigation"


// ===============================
// COMPONENTE HERO
// ===============================

function Hero() {

  // ===============================
  // IMÁGENES DEL CARRUSEL
  // ===============================

  const images = [

    "/flowersCrochet/products/tortuga.png",

    "/flowersCrochet/products/conejitaballet.png",

    "/flowersCrochet/products/miffy.png",

    "/flowersCrochet/products/amigurumi.jpg",

  ]


  // ===============================
  // RETURN
  // ===============================

  return (

    <section

      className="min-h-screen flex items-center overflow-hidden"

      style={{

        backgroundImage:
          "linear-gradient(rgba(255,247,248,0.92), rgba(255,247,248,0.92)), url('/flowersCrochet/patternFlowers.png')",

        backgroundSize: "cover",

        backgroundPosition: "center",

        backgroundRepeat: "repeat",

      }}

    >

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid md:grid-cols-2 gap-20 items-center">


        {/* ===============================
            TEXTO
        =============================== */}

        <motion.div

          initial={{ opacity: 0, x: -60 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

        >

          {/* ETIQUETA */}
          <span className="bg-pink-100 text-pink-500 px-5 py-2 rounded-full text-sm font-medium">

            Handmade with love 💖

          </span>


          {/* TITULO */}
          <h1 className="text-5xl md:text-7xl font-black text-[#5C4B51] leading-tight mt-8">

            Flowers Crochet 🌸

          </h1>


          {/* DESCRIPCIÓN */}
          <p className="text-gray-500 text-lg md:text-xl mt-8 leading-relaxed">

            Flores, amigurumis y accesorios tejidos personalizados hechos con amor ✨

          </p>


          {/* BOTONES */}
          <div className="flex flex-col sm:flex-row gap-5 mt-10">


            {/* BOTON CATALOGO */}
            <Link

              to="/catalogo"

              className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-5 rounded-full shadow-lg transition-all hover:scale-105 text-center"

            >

              Ver catálogo 🌸

            </Link>


            {/* BOTON WHATSAPP */}
            <a

              href="https://wa.me/50688115650"

              target="_blank"

              rel="noreferrer"

              className="bg-white border border-pink-200 hover:bg-pink-50 text-pink-400 px-8 py-5 rounded-full shadow-md transition-all text-center"

            >

              WhatsApp 📲

            </a>

          </div>

        </motion.div>


        {/* ===============================
            CARRUSEL
        =============================== */}

        <motion.div

          initial={{ opacity: 0, x: 60 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

          className="relative"

        >


          {/* SWIPER */}
          <Swiper

            modules={[
              Navigation,
              Autoplay
            ]}

            navigation={true}

            autoplay={{

              delay: 3000,

              disableOnInteraction: false,

            }}

            loop={true}

            className="rounded-[40px]"

          >


            {/* MAP IMAGENES */}
            {images.map((image, index) => (

              <SwiperSlide key={index}>


                <img

                  src={image}

                  alt="Flowers Crochet"

                  className="w-full h-[550px] object-cover rounded-[40px] shadow-2xl"

                />


              </SwiperSlide>

            ))}

          </Swiper>

        </motion.div>

      </div>

    </section>

  )
}


// ===============================
// EXPORTACIÓN
// ===============================

export default Hero