import Img from "./Img.jsx";
import { badges } from "../data/products.js";
import { money } from "../utils.js";

// Grade de produtos usada na home, na loja e nos favoritos.
export default function ProductGrid({ products, onSelect, favorites = [], onToggleFavorite }) {
  return (
    <div className="product-grid">
      {products.map((product) => {
        const isFavorite = favorites.includes(product.id);
        return (
          <article className="product-card" key={product.id}>
            <button className="product-image" onClick={() => onSelect(product)} aria-label={`Ver ${product.name}`}>
              <Img src={product.image} alt={product.name} />
              {badges[product.id] && <span className="tag">{badges[product.id]}</span>}
              <span className="quick-view">VER PEÇA ↗</span>
            </button>

            {onToggleFavorite && (
              <button
                className={isFavorite ? "fav-button active" : "fav-button"}
                aria-label={isFavorite ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
                aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(product.id)}
              >
                {isFavorite ? "♥" : "♡"}
              </button>
            )}

            <div className="product-info">
              <div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>
              </div>
              <strong>{money(product.price)}</strong>
            </div>
          </article>
        );
      })}
    </div>
  );
}
