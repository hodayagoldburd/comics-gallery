import { useState } from "react"
import { categories } from "./data/categories"
import { comics } from "./data/comics"
import CategoryTabs from "./cmp/CategoryTabs"
import ComicGallery from "./cmp/ComicGallery"

function App() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id)

  const filteredComics = comics.filter(
    (comic) => comic.categoryId === selectedCategory
  )

  const dailyComic =
    filteredComics[Math.floor(Math.random() * filteredComics.length)]

  return (
    <main className="app">
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <ComicGallery comic={dailyComic} />
    </main>
  )
}

export default App