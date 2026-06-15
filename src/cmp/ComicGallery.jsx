function ComicGallery({ comic }) {
  if (!comic) {
    return (
      <section className="comic-display">
        <h1>אין עדיין קומיקס בקטגוריה הזו</h1>
      </section>
    )
  }

  return (
    <section className="comic-display">
      <p className="daily-label">הקומיקס היומי</p>
      <h1>{comic.title}</h1>

      <div className="comic-frame">
        <img src={comic.image} alt={comic.title} />
      </div>

      {comic.description && <p className="comic-description">{comic.description}</p>}
    </section>
  )
}

export default ComicGallery