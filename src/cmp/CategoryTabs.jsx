function CategoryTabs({ categories, selectedCategory, onSelectCategory }) {
  return (
    <aside className="sidebar">
      <h2>קטגוריות</h2>

      <nav className="category-tabs">
        {categories.map((category) => (
          <button
            key={category.id}
            className={
              selectedCategory === category.id
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => onSelectCategory(category.id)}
          >
            {category.title}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default CategoryTabs