import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react"

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {

  // CARGAR LOCALSTORAGE
  const [favorites, setFavorites] = useState(() => {

    const storedFavorites =
      localStorage.getItem("favorites")

    return storedFavorites
      ? JSON.parse(storedFavorites)
      : []

  })

  // GUARDAR
  useEffect(() => {

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    )

  }, [favorites])

  // TOGGLE
  const toggleFavorite = (product) => {

    const exists = favorites.find(
      (item) => item.id === product.id
    )

    if (exists) {

      setFavorites(
        favorites.filter(
          (item) => item.id !== product.id
        )
      )

    } else {

      setFavorites([
        ...favorites,
        product
      ])

    }

  }

  // VERIFICAR
  const isFavorite = (id) => {

    return favorites.some(
      (item) => item.id === id
    )

  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}