import { useState } from "react";
import { restaurant, categories } from "./menuData";
import "./App.css";

function formatPrice(value) {
  return value.toLocaleString("en-US");
}

function PizzaCard({ item, currency }) {
  const [hovered, setHovered] = useState(false);

  return (
    <li
      className={`pizza-card${hovered ? " is-hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-media">
        {item.image ? (
          <img src={item.image} alt={item.name} loading="lazy" />
        ) : (
          <div className="card-media-fallback">🍕</div>
        )}
        {item.spicy && <span className="badge-spicy">🌶️ Spicy</span>}
      </div>

      <div className="card-body">
        <div className="card-head">
          <h3 className="pizza-name">{item.name}</h3>
          <span className={`pizza-price${hovered ? " is-active" : ""}`}>
            {currency} {formatPrice(item.price)}
          </span>
        </div>
        <p className="pizza-ingredients">{item.ingredients}</p>
        <p className="pizza-ingredients-en">{item.ingredientsEn}</p>
      </div>
    </li>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">CT · Redion Cara</p>
          <h1>{restaurant.name}</h1>
          <p className="tagline">{restaurant.tagline}</p>
          <p className="meta">
            <span>📍 {restaurant.address}</span>
            <span>📞 {restaurant.phone}</span>
          </p>
        </div>
      </header>

      <nav className="nav">
        {categories.map((cat) => (
          <a key={cat.id} href={`#${cat.id}`} className="nav-link">
            {cat.name}
          </a>
        ))}
      </nav>

      <main>
        {categories.map((cat) => (
          <section key={cat.id} id={cat.id} className="category">
            <h2 className="category-title">{cat.name}</h2>
            <ul className="pizza-grid">
              {cat.items.map((item) => (
                <PizzaCard
                  key={cat.id + item.name}
                  item={item}
                  currency={restaurant.currency}
                />
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p>This is a demo project by Redion Cara for the course.</p>
        <p className="footer-sub">
          Menu data sourced from Wolt · Prices in ALL (Albanian Lek) and subject
          to change · Not affiliated with Pizzarte or Wolt.
        </p>
      </footer>
    </div>
  );
}
