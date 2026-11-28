
import "../index.css";

function Gallery() {
  const photos = [
    "yoga1.jpeg",
    "yoga2.jpeg",
    "yoga3.jpeg",
    "yoga4.jpeg",
    "yoga5.jpeg",
    "yoga6.jpeg",
    "yoga7.jpeg",
    "yoga8.jpeg",
    "yoga9.jpeg",
  ];

  return (
    <main>
      <section className="gallery section">
        <p className="section-label">OUR MOMENTS</p>

        <h1>Glimpses of Yogasan School</h1>

        <p className="gallery-description">
          A glimpse of our yoga sessions, activities and
          wellness journey.
        </p>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <div className="gallery-item" key={photo}>
              <img
                src={`/images/gallery/${photo}`}
                alt={`Yoga activity ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Gallery;
