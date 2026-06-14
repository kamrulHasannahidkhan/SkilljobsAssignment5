const categories = [
  { id: 1, name: "Sharee",      image: "/img1.png" },
  { id: 2, name: "Three Piece", image: "/img1.png" },
  { id: 3, name: "Two Piece",   image: "/img1.png" },
  { id: 4, name: "Hijab",       image: "/img1.png" },
  { id: 5, name: "Royal Abaya", image: "/img1.png" },
];

export default function CategorySection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital@1&family=Inter:wght@400;500;600&display=swap');

        .cat-wrapper {
          background: #f0f0f0;
          padding: 16px;
          font-family: 'Inter', sans-serif;
        }

        .cat-section {
          background: #f0f0f0;
          padding: 0;
        }

        /* ── Header ── */
        .cat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .cat-title {
          font-size: 16px;
          font-weight: 600;
          color: #111;
          display: flex;
          align-items: baseline;
          gap: 5px;
        }

        .cat-title-italic {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-weight: 400;
          color: #555;
          font-size: 15px;
        }

        .cat-explore-btn {
          background: #F5C518;
          color: #111;
          font-size: 11px;
          font-weight: 600;
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: background 0.2s;
          white-space: nowrap;
        }
        .cat-explore-btn:hover { background: #e0b300; }

        /* ── Grid ── */
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
        }

        @media (max-width: 768px) {
          .cat-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 480px) {
          .cat-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* ── Card ── */
        .cat-card {
          background: #fff;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          border: 1px solid #e8e8e8;
        }
        .cat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.10);
        }

        .cat-card-img {
          width: 100%;
          aspect-ratio: 3 / 4;
          object-fit: cover;
          object-position: top center;
          display: block;
          background: #f5f5f5;
        }

        .cat-card-label {
          padding: 8px 10px;
          font-size: 12px;
          font-weight: 500;
          color: #222;
          text-align: center;
          border-top: 1px solid #f0f0f0;
        }
      `}</style>

      <div className="cat-wrapper">
        <section className="cat-section">
          {/* Header */}
          <div className="cat-header">
            <h2 className="cat-title">
              Category <span className="cat-title-italic">Section</span>
            </h2>
            <button className="cat-explore-btn">Explore More</button>
          </div>

          {/* Cards */}
          <div className="cat-grid">
            {categories.map((cat) => (
              <div className="cat-card" key={cat.id}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="cat-card-img"
                />
                <div className="cat-card-label">{cat.name}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}