import Hero from "../components/home/Hero"
import Categories from "../components/home/Categories"
import FeaturedProducts from "../components/home/FeaturedProducts"
import OrderInfo from "../components/home/OrderInfo"

import Footer from "../components/layout/Footer"

function Home() {

  return (
    <div>

      <Hero />

      <Categories />

      <FeaturedProducts />

      <OrderInfo />

      <Footer />

    </div>
  )
}

export default Home