import ProductGrid from "../components/ProductGrid.jsx";
import { products } from "../data/products.js";

export default function Favorites({ favorites, onSelect, onToggleFavorite, go }) {
  const list = products.filter((p) => favorites.includes(p.id));

  return (
    <section className="section page-section">
      <span className="eyebrow">SUAS ESCOLHAS</span>
      <h2>
        MEUS <span>FAVORITOS.</span>
      </h2>

      {list.length === 0 ? (
        <div className="empty-state">
          <p>Você ainda não favoritou nenhuma peça. Toque no ♡ das peças que gostar.</p>
          <button className="primary" onClick={() => go("loja")}>
            EXPLORAR PEÇAS
          </button>
        </div>
      ) : (
        <ProductGrid
          products={list}
          onSelect={onSelect}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  );
}
