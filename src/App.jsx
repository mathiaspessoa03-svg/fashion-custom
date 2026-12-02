
import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./extras.css";
import Img from "./components/Img.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Footer from "./components/Footer.jsx";
import { Benefits, Categories, HowItWorks, Newsletter } from "./components/HomeSections.jsx";
import Shop from "./pages/Shop.jsx";
import Favorites from "./pages/Favorites.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderDone from "./pages/OrderDone.jsx";

import { featuredIds, products } from "./data/products.js";
import { installment, loadStored, money, saveStored } from "./utils.js";

// Fontes que a pessoa pode escolher para o texto da camiseta
const FONTS = [
  { label: "Impacto", css: "'Archivo Black', sans-serif" },
  { label: "Grafite", css: "'Permanent Marker', cursive" },
  { label: "Quadrinho", css: "'Bangers', cursive" },
  { label: "Moderna", css: "'DM Sans', sans-serif" },
];

const initialDesign = () => ({
  text: "",
  textColor: "#ffffff",
  image: "",
  textX: 50,
  textY: 47,
  imageX: 50,
  imageY: 45,
  imageScale: 1,
  textScale: 1,
  font: FONTS[0].css,
});


function App() {
  const [page, setPage] = useState("inicio");
  const [cart, setCart] = useState(() => loadStored("fc-cart", []));
  const [favorites, setFavorites] = useState(() => loadStored("fc-favorites", []));
  const [coupon, setCoupon] = useState(() => loadStored("fc-coupon", ""));
  const [shopCategory, setShopCategory] = useState("Todas");
  const [order, setOrder] = useState(null);
  const [selected, setSelected] = useState(null);
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("#171717");
  const [side, setSide] = useState("frente");
  const [designs, setDesigns] = useState({
    frente: initialDesign(),
    costas: initialDesign(),
  });
  const [notice, setNotice] = useState("");
  const [dragging, setDragging] = useState(null);
  const previewRef = useRef(null);
const designAreaRef = useRef(null);

  const design = designs[side];

  // Guarda sacola, favoritos e cupom no navegador (continuam ao recarregar a página)
  useEffect(() => saveStored("fc-cart", cart), [cart]);
  useEffect(() => saveStored("fc-favorites", favorites), [favorites]);
  useEffect(() => saveStored("fc-coupon", coupon), [coupon]);

  // Fecha a janela do produto com a tecla Esc
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function go(next) {
    setPage(next);
    window.scrollTo({ top: 0 });
  }

  function showNotice(text) {
    setNotice(text);
    window.setTimeout(() => setNotice(""), 2500);
  }

  function toggleFavorite(id) {
    const isFavorite = favorites.includes(id);
    setFavorites((old) => (isFavorite ? old.filter((x) => x !== id) : [...old, id]));
    showNotice(isFavorite ? "Removido dos favoritos." : "Adicionado aos favoritos ♥");
  }

  function openCategory(category) {
    setShopCategory(category);
    go("loja");
  }

  function confirmOrder(newOrder) {
    setOrder(newOrder);
    setCart([]);
    setCoupon("");
    go("pedido");
  }

  function updateDesign(field, value) {
    setDesigns((old) => ({
      ...old,
      [side]: { ...old[side], [field]: value },
    }));
  }

  function addToCart(product, custom = false) {
    if (custom) {
      setCart((old) => [
        ...old,
        {
          key: `custom-${Date.now()}`,
          id: product.id,
          name: product.name,
          price: product.price,
          size,
          color,
          qty: 1,
          custom: {
            frente: { ...designs.frente },
            costas: { ...designs.costas },
          },
        },
      ]);
    } else {
      // Mesma peça no mesmo tamanho: soma a quantidade em vez de repetir a linha
      const key = `${product.id}-${size}`;
      setCart((old) => {
        if (old.some((item) => item.key === key)) {
          return old.map((item) => (item.key === key ? { ...item, qty: Math.min(10, item.qty + 1) } : item));
        }
        return [
          ...old,
          {
            key,
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            qty: 1,
            custom: null,
          },
        ];
      });
    }
    setSelected(null);
    showNotice("Produto adicionado à sacola!");
  }

  function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("Escolha um arquivo de imagem.");
      window.setTimeout(() => setNotice(""), 2500);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setNotice("A imagem deve ter até 5 MB.");
      window.setTimeout(() => setNotice(""), 2500);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => updateDesign("image", reader.result);
    reader.readAsDataURL(file);
    event.target.value = "";
  }

    function startDrag(event, type) {
      event.preventDefault();
      event.stopPropagation();
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(type);
    }

    function moveDesign(event) {
    if (!dragging || !designAreaRef.current) return;

  const rect = designAreaRef.current.getBoundingClientRect();
      const x = Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100));

      if (dragging === "text") {
        updateDesign("textX", x);
        updateDesign("textY", y);
      } else {
        updateDesign("imageX", x);
        updateDesign("imageY", y);
      }
    }

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => go("inicio")}>
          <span>F</span>ASHION<span className="purple">CUSTOM.</span>
        </button>

        <nav>
          {[
            ["inicio", "Início"],
            ["loja", "Loja"],
            ["personalizar", "Personalizar"],
            
          ].map(([id, label]) => (
            <button key={id} className={page === id ? "active" : ""} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label={`Favoritos (${favorites.length})`}
            onClick={() => go("favoritos")}
          >
            ♥ <span>{favorites.length}</span>
          </button>
          <button className="cart-button" onClick={() => go("carrinho")}>
            SACOLA <span>{cartCount}</span>
          </button>
        </div>
      </header>

      {notice && <div className="notice">{notice}</div>}

      {page === "inicio" && (
        <>
          <main className="hero">
            <div className="hero-copy">
              <span className="eyebrow">SUA IDEIA. SUA ROUPA. SEU ESTILO.</span>
              <h1>VISTA SUA<br /><span>CRIATIVIDADE.</span></h1>
              <p>Chega de usar o mesmo que todo mundo. Crie, personalize e mostre sua identidade.</p>
              <div className="hero-actions">
                <button className="primary" onClick={() => go("personalizar")}>CRIAR MINHA ROUPA ↗</button>
                <button className="secondary" onClick={() => go("loja")}>EXPLORAR LOJA</button>
              </div>
              <div className="hero-note">✦ NÃO É SÓ ROUPA. É SOBRE VOCÊ.</div>
            </div>
          <div className="hero-art">
  <div className="hero-phrase">
    <span>SEU ESTILO. SUAS REGRAS.</span>
    <h2>
      NÃO SIGA.
      <br />
      <strong>CRIE O SEU.</strong>
    </h2>
    <p>Vista algo que tenha a sua identidade.</p>
 <div className="hero-seal">
  <div className="seal-circle">
    <span>FASHION</span>
    <strong>FC</strong>
    <span>CUSTOM</span>
  </div>
  <p>CREATE YOUR OWN STYLE ✳</p>
</div>
  </div>

</div>
          </main>

          <section className="intro-strip">
            <span>✳ CRIE</span><span>✳ PERSONALIZE</span><span>✳ SE EXPRESSE</span><span>✳ SEJA VOCÊ</span>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ESCOLHA SEU PRÓXIMO LOOK</span>
                <h2>PEÇAS EM <span>DESTAQUE.</span></h2>
              </div>
              <button className="text-button" onClick={() => go("loja")}>VER TODAS ↗</button>
            </div>
            <ProductGrid
              products={featuredIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)}
              onSelect={setSelected}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          </section>

          <Benefits />
          <Categories onPick={openCategory} />
          <HowItWorks onStart={() => go("personalizar")} />
          <Newsletter />
        </>
      )}

      {page === "loja" && (
        <Shop
          category={shopCategory}
          setCategory={setShopCategory}
          onSelect={setSelected}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {page === "favoritos" && (
        <Favorites favorites={favorites} onSelect={setSelected} onToggleFavorite={toggleFavorite} go={go} />
      )}

      {page === "personalizar" && (
        <section className="section page-section">
          <span className="eyebrow">SEU ESTILO, SUAS REGRAS</span>
          <h2>ESTÚDIO <span>CRIATIVO.</span></h2>
          <p className="muted">Monte sua camiseta do zero. Cada detalhe é seu.</p>

          <div className="custom-layout">
            <div className="studio">
              <div className="studio-toolbar">
                <span>PRÉVIA DA SUA PEÇA</span>
                <div className="side-switch">
                  <button className={side === "frente" ? "active" : ""} onClick={() => setSide("frente")}>FRENTE</button>
                  <button className={side === "costas" ? "active" : ""} onClick={() => setSide("costas")}>COSTAS</button>
                </div>
              </div>

              <div
                className="shirt-stage"
                ref={previewRef}
                onPointerMove={moveDesign}
                onPointerUp={() => setDragging(null)}
                onPointerCancel={() => setDragging(null)}
              >
                <svg className="shirt-shape" viewBox="0 0 300 330" role="img" aria-label="Camiseta personalizada">
                  <path
                    d="M95 25 L125 12 Q150 42 175 12 L205 25 L282 65 L250 135 L220 119 L220 310 L80 310 L80 119 L50 135 L18 65 Z"
                    fill={color}
                    stroke="rgba(255,255,255,.15)"
                    strokeWidth="2"
                  />
                  <path d="M125 12 Q150 70 175 12" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="3"/>
                  <path d="M80 119 L80 310 M220 119 L220 310" stroke="rgba(255,255,255,.08)" fill="none"/>
                </svg>

                <div className="design-area" ref={designAreaRef}>
                  {design.image && (
                    <img
                      className="design-image draggable-design"
                      src={design.image}
                      alt="Sua estampa"
                      draggable="false"
                      onPointerDown={(e) => startDrag(e, "image")}
                     style={{
  left: `${design.imageX}%`,
  top: `${design.imageY}%`,
  width: `${100 * design.imageScale}%`,
  transform: "translate(-50%, -50%)",
  cursor: dragging === "image" ? "grabbing" : "grab",
}}  
                    />
                  )}

                 {design.text && (
  <div
    className="design-text draggable-design"
    onPointerDown={(e) => startDrag(e, "text")}
    style={{
      left: `${design.textX}%`,
      top: `${design.textY}%`,
      color: design.textColor,
      fontSize: `${24 * design.textScale}px`,
      fontFamily: design.font,
      cursor: dragging === "text" ? "grabbing" : "grab",
    }}
  >
    {design.text}
  </div>
)}
                </div>
                {!design.text && !design.image && (
                  <div className="empty-design">SUA ARTE<br />APARECERÁ AQUI</div>
                )}
              </div>
              <p className="stage-tip">✦ Arraste os elementos para posicionar na camiseta.</p>
            </div><div className="option-group">
              <label>AJUSTAR TAMANHO DA ARTE</label>

              {!design.image && !design.text && (
                <p>Adicione um texto ou uma imagem para ajustar o tamanho.</p>
              )}

              {design.image && (
                <div className="scale-row">
                  <p>Estampa · {Math.round(design.imageScale * 100)}%</p>
                  <div>
                    <button aria-label="Diminuir estampa" onClick={() => updateDesign("imageScale", Math.max(0.3, design.imageScale - 0.1))}>−</button>
                    <button aria-label="Aumentar estampa" onClick={() => updateDesign("imageScale", Math.min(3, design.imageScale + 0.1))}>+</button>
                  </div>
                </div>
              )}

              {design.text && (
                <div className="scale-row">
                  <p>Texto · {Math.round(design.textScale * 100)}%</p>
                  <div>
                    <button aria-label="Diminuir texto" onClick={() => updateDesign("textScale", Math.max(0.5, design.textScale - 0.1))}>−</button>
                    <button aria-label="Aumentar texto" onClick={() => updateDesign("textScale", Math.min(3, design.textScale + 0.1))}>+</button>
                  </div>
                </div>
              )}
            </div>

            <div className="custom-options">
              <div className="option-group">
                <label>01 — COR DA CAMISETA</label>
                <div className="swatches">
                  {[
                    ["#171717", "Preto"],
                    ["#eee9e4", "Off-white"],
                    ["#7650d8", "Roxo"],
                    ["#a9b9d0", "Azul"],
                    ["#c56c87", "Rosa"],
                    ["#777777", "Cinza"],
                  ].map(([c, name]) => (
                    <button
                      key={c}
                      title={name}
                      aria-label={name}
                      className={color === c ? "swatch active" : "swatch"}
                      style={{ background: c }}
                      onClick={() => setColor(c)}
                    />
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label>02 — TAMANHO</label>
                <div className="sizes">
                  {["P", "M", "G", "GG"].map((s) => (
                    <button key={s} className={size === s ? "chosen" : ""} onClick={() => setSize(s)}>{s}</button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label>03 — ADICIONE SEU TEXTO</label>
                <input
                  maxLength={30}
                  value={design.text}
                  onChange={(e) => updateDesign("text", e.target.value)}
                  placeholder="Ex: YOUR OWN STYLE"
                />
                <div className="color-options">
                  <span>Cor do texto:</span>
                  {["#ffffff", "#171717", "#a17aff", "#ffcc55", "#ff729b"].map((c) => (
                    <button
                      key={c}
                      aria-label={`Cor do texto ${c}`}
                      className={design.textColor === c ? "text-swatch selected" : "text-swatch"}
                      style={{ background: c }}
                      onClick={() => updateDesign("textColor", c)}
                    />
                  ))}
                </div>
                <div className="font-options">
                  <span>Fonte:</span>
                  {FONTS.map((f) => (
                    <button
                      key={f.label}
                      className={design.font === f.css ? "font-chip selected" : "font-chip"}
                      style={{ fontFamily: f.css }}
                      onClick={() => updateDesign("font", f.css)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                {design.text && (
                  <button className="clear-button" onClick={() => updateDesign("text", "")}>REMOVER TEXTO ×</button>
                )}
              </div>

              <div className="option-group">
                <label>04 — ENVIE SUA ESTAMPA</label>
                <label className="upload-button">
                  <span>＋</span> ESCOLHER IMAGEM
                  <input type="file" accept="image/*" onChange={handleUpload} />
                </label>
                <small className="muted">PNG, JPG ou WEBP · Máximo 5 MB</small>
                {design.image && (
                  <button className="clear-button" onClick={() => updateDesign("image", "")}>REMOVER IMAGEM ×</button>
                )}
              </div>

              <div className="option-group">
                <label>05 — FINALIZAR CRIAÇÃO</label>
                <div className="price-line">
                  <span>Sua camiseta personalizada</span>
                  <strong>R$ 89,90</strong>
                </div>
                <button
                  className="primary full"
                  onClick={() => addToCart({ id: 99, name: "Camiseta personalizada", price: 89.90 }, true)}
                >
                  ADICIONAR À SACOLA ↗
                </button>
                <small className="muted">Sua criação será salva junto com o pedido nesta demonstração.</small>
              </div>
            </div>
          </div>
        </section>
      )}

      {page === "carrinho" && (
        <Cart cart={cart} setCart={setCart} coupon={coupon} setCoupon={setCoupon} go={go} />
      )}

      {page === "checkout" && <Checkout cart={cart} coupon={coupon} onConfirm={confirmOrder} go={go} />}

      {page === "pedido" && <OrderDone order={order} go={go} />}

      <Footer go={go} />

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}>
            <button className="close" aria-label="Fechar" onClick={() => setSelected(null)}>×</button>
            <Img src={selected.image} alt={selected.name} />
            <div className="modal-info">
              <span className="eyebrow">FASHION CUSTOM · {selected.category.toUpperCase()}</span>
              <h2>{selected.name}</h2>
              <strong>{money(selected.price)}</strong>
              <small className="muted">ou 3x de {installment(selected.price)} sem juros</small>
              <label>TAMANHO</label>
              <div className="sizes">
                {["P", "M", "G", "GG"].map((s) => (
                  <button key={s} className={size === s ? "chosen" : ""} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <button className="primary full" onClick={() => addToCart(selected)}>ADICIONAR À SACOLA</button>
              <button className="secondary full" onClick={() => toggleFavorite(selected.id)}>
                {favorites.includes(selected.id) ? "♥ NOS FAVORITOS" : "♡ FAVORITAR"}
              </button>
              <button className="secondary full" onClick={() => { setSelected(null); go("personalizar"); }}>PERSONALIZAR UMA CAMISETA</button>
              <small className="muted">Frete grátis acima de R$ 299 · troca em até 30 dias</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
