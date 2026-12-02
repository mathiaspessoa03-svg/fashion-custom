import { useMemo, useState } from "react";
import ProductGrid from "../components/ProductGrid.jsx";
import { categories, products } from "../data/products.js";
import { normalize } from "../utils.js";

const SORTS = [
  { id: "relevancia", label: "Relevância" },
  { id: "menor", label: "Menor preço" },
  { id: "maior", label: "Maior preço" },
  { id: "az", label: "Nome (A–Z)" },
];

export default function Shop({ category, setCategory, onSelect, favorites, onToggleFavorite }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("relevancia");

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    let list = products.filter((p) => {
      const matchCategory = category === "Todas" || p.category === category;
      const matchQuery = !q || normalize(p.name).includes(q) || normalize(p.category).includes(q);
      return matchCategory && matchQuery;
    });

    if (sort === "menor") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "maior") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    return list;
  }, [query, category, sort]);

  const hasFilters = query.trim() !== "" || category !== "Todas" || sort !== "relevancia";

  function clearFilters() {
    setQuery("");
    setCategory("Todas");
    setSort("relevancia");
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">ENCONTRE SEU ESTILO</span>
      <h2>
        NOSSA <span>LOJA.</span>
      </h2>
      <p className="muted">Escolha uma peça e deixe ela com a sua cara.</p>

      <div className="shop-toolbar">
        <div className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar peça (ex.: moletom, Nike, jaqueta)"
            aria-label="Buscar peça"
          />
        </div>

        <label className="sort-box">
          <span>ORDENAR</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="chips" role="group" aria-label="Categorias">
        {categories.map((c) => {
          const count = c === "Todas" ? products.length : products.filter((p) => p.category === c).length;
          return (
            <button key={c} className={category === c ? "chip active" : "chip"} onClick={() => setCategory(c)}>
              {c} <small>{count}</small>
            </button>
          );
        })}
      </div>

      <div className="result-line">
        <span>
          {visible.length} {visible.length === 1 ? "peça encontrada" : "peças encontradas"}
        </span>
        {hasFilters && (
          <button className="text-button" onClick={clearFilters}>
            LIMPAR FILTROS ×
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <ProductGrid
          products={visible}
          onSelect={onSelect}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <div className="empty-state">
          <p>Nenhuma peça encontrada para essa busca.</p>
          <button className="primary" onClick={clearFilters}>
            VER TODAS AS PEÇAS
          </button>
        </div>
      )}
    </section>
  );
}
