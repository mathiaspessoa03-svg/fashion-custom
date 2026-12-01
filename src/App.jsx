
import { useRef, useState } from "react";
import "./App.css";



const products = [
  {
    id: 1,
    name: "Deus Te Perdoe",
    price: 89.90,
    category: "Estampadas",
    image: "https://acdn-us.mitiendanube.com/stores/007/923/827/products/camiseta-deus-te-perdoe-preta-0de1578223da8e3c9017883926976734-480-0.webp"
  },
  {
    id: 2,
    name: "Nike Sportswear",
    price: 119.90,
    category: "Streetwear",
    image: "https://imgnike-a.akamaihd.net/1920x1920/061158ID.jpg"
  },
  {
    id: 3,
    name: "Nike Urban Jacket",
    price: 229.90,
    category: "Streetwear",
    image: "https://imgnike-a.akamaihd.net/1920x1920/0597387Y.jpg"
  },
  {
    id: 4,
    name: "Nike Collection",
    price: 149.90,
    category: "Streetwear",
    image: "https://cdn-images.farfetch-contents.com/39/86/72/49/39867249_73499814_300.jpg"
  },
  {
    id: 5,
    name: "Burj Original",
    price: 99.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/whatsapp-image-2026-05-28-at-12-49-37-9a4436bc1cb01c52bc17799833940537-1024-1024.webp"
  },
  {
    id: 6,
    name: "Burj Essential",
    price: 99.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/cc52bf9a9fde9a5707b6acfe433e8eed-bb27b9676d5876f23117690241169417-480-0.webp"
  },
  {
    id: 7,
    name: "Burj Urban",
    price: 109.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/whatsapp-image-2026-07-18-at-17-13-01-1-595a71c387b8a5ab2e17844056754671-1024-1024.webp"
  },
  {
    id: 8,
    name: "Burj Winter",
    price: 189.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/3856445db5b821888f05e288d45351d2-2553ebd1bef9b73e8917944466284604-1024-1024.webp"
  },
  {
    id: 9,
    name: "Burj Street 01",
    price: 99.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/0259967ca1af7647bd2449c1e994d63e-567b3ba2e7a4db17f117883134679975-480-0.webp"
  },
  {
    id: 10,
    name: "Burj Street 02",
    price: 109.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/60e7cce05fd85bd7a0a03573043e1178-d595bb7944ff0301c017892554424951-480-0.jpeg"
  },
  {
    id: 11,
    name: "Burj Graphic",
    price: 119.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/003/134/751/products/b413606f526fe79631168f75ad1d47a6-0c8bd5bded7bf5c18017897355126761-1024-1024.webp"
  },
  {
    id: 12,
    name: "Arabic Snakes",
    price: 99.90,
    category: "Estampadas",
    image: "https://acdn-us.mitiendanube.com/stores/007/923/827/products/arabic-snakes-preta-7b7b99564c2ee86e2917951778959105-480-0.webp"
  },
  {
    id: 13,
    name: "Deus Te Perdoe Rosa",
    price: 99.90,
    category: "Estampadas",
    image: "https://acdn-us.mitiendanube.com/stores/007/923/827/products/camiseta-deus-te-perdoe-preta-rosa-65f2f147f57027e83b17863186152282-480-0.webp"
  },
  {
    id: 14,
    name: "Coletes Street",
    price: 89.90,
    category: "Streetwear",
    image: "https://acdn-us.mitiendanube.com/stores/007/923/827/products/camiseta-coletes-a73a957d06aca89d6517863204584607-480-0.webp"
  },
  {
    id: 15,
    name: "Urban Bomber",
    price: 249.90,
    category: "Jaquetas",
    image: "https://cdn-images.farfetch-contents.com/34/78/92/80/34789280_65965978_600.jpg"
  },
  {
    id: 16,
    name: "Retro Puffer",
    price: 299.90,
    category: "Jaquetas",
    image: "https://cdn-images.farfetch-contents.com/25/03/20/47/25032047_55265802_1000.jpg"
  },
  {
    id: 17,
    name: "Alcatraz Hoodie",
    price: 219.90,
    category: "Moletons",
    image: "https://cdn-images.farfetch-contents.com/32/50/38/57/32503857_62604744_600.jpg"
  },

  {
    id: 18,
    name: "Tech Fleece Zip",
    price: 249.90,
    category: "Moletons",
    image: "https://www.nocta.com/cdn/shop/files/ZIPUP_BLACK_1.png?v=1690325785"
  },
  {
    id: 19,
    name: "Izzy 52 Squabble Up",
    price: 149.90,
    category: "Streetwear",
    image: "https://dcdn-us.mitiendanube.com/stores/003/552/544/products/izzy-52-squabble-up-cinza-boxy-costas-a33cb415763858f30917408810474666-1024-1024-c7f779593fd096fc6d17930202554834-480-0.webp"
  },
  {
    id: 20,
    name: "Daniel Caesar",
    price: 139.90,
    category: "Estampadas",
    image: "https://dcdn-us.mitiendanube.com/stores/003/552/544/products/daniel-c-frente-branca-boxy-09d5b26b75244b792917407721892090-480-0.webp"
  },
  {
    id: 21,
    name: "Ouça Músicas Brasileiras",
    price: 129.90,
    category: "Estampadas",
    image: "https://dcdn-us.mitiendanube.com/stores/003/552/544/products/over-off-white-frente-ouca-musicas-brasileiras-33ab887b71ced1253117792826614386-1024-1024.webp"
  },
  {
    id: 22,
    name: "Blond",
    price: 139.90,
    category: "Estampadas",
    image: "https://dcdn-us.mitiendanube.com/stores/003/552/544/products/boxy-off-white-frente-blond-8acde3fbdceedcafe317521833107983-480-0.webp"
  },
  {
    id: 23,
    name: "MUD Black",
    price: 119.90,
    category: "Streetwear",
    image: "https://dcdn-us.mitiendanube.com/stores/003/552/544/products/camiseta-preta-frente-5-b69640d1d6645154f117216870715114-480-0.webp"
  },
  {
    id: 24,
    name: "Chrome Hearts Hoodie",
    price: 499.90,
    category: "Moletons",
    image: "https://cdn-images.farfetch-contents.com/31/91/15/82/31911582_62133891_1000.jpg"
  },
  {
    id: 25,
    name: "Denim Tears Cotton Wreath",
    price: 399.90,
    category: "Moletons",
    image: "https://cdn.shopify.com/s/files/1/0631/5134/1738/files/newcop-denim-tears-cotton-wreath-hoodie-black-monochrome-ropa-1.png?v=1780226553"
  },
  {
    id: 26,
    name: "Denim Tears Grey Sweatshirt",
    price: 349.90,
    category: "Moletons",
    image: "http://newcop.com/cdn/shop/articles/newcop-denim-tears-the-cotton-wreath-sweatshirt-grey-ropa-1.png?v=1792591781"
  },
  {
    id: 27,
    name: "Denim Tears Big Cotton Wreath",
    price: 449.90,
    category: "Moletons",
    image: "https://cdn-images.farfetch-contents.com/30/00/33/57/30003357_59026766_600.jpg"
  },
  {
    id: 28,
    name: "Denim Tears x Corteiz",
    price: 499.90,
    category: "Moletons",
    image: "https://cdn-images.farfetch-contents.com/32/50/38/79/32503879_62604525_600.jpg"
  },

  
  {
    id: 29,
    name: "Central Cee Hoodie",
    price: 249.90,
    category: "Moletons",
    image: "https://http2.mlstatic.com/D_NQ_NP_738537-CBT74156863622_012024-O-jm-moletom-com-capuz-central-cee-23-moda-manga-comprida.webp"
  },
  {
    id: 30,
    name: "Trapstar Black Yellow",
    price: 229.90,
    category: "Conjuntos",
    image: "https://ttsneakers.com.br/cdn/shop/files/327.png?v=1750281860&width=1445"
  },
  {
    id: 31,
    name: "EVOM Veigh Hoodie",
    price: 299.90,
    category: "Moletons",
    image: "https://www.evom.art/cdn/shop/files/hoodiepretofrente_1.png?v=1752190896"
  },
  {
    id: 32,
    name: "Corteiz Central Cee",
    price: 189.90,
    category: "Streetwear",
    image: "https://images.stockx.com/images/Corteiz-x-Cental-Cee-Cant-Rush-Greatness-Tee-Black.jpg?bg=FFFFFF&dpr=1&fit=fill&h=384&q=60&trim=color&updated_at=1738012617&w=576"
  },
  {
    id: 33,
    name: "Corteiz Brasil",
    price: 199.90,
    category: "Streetwear",
    image: "https://6ixcompany.com.br/cdn/shop/files/corteiz-jersey-ie8m3q07d8_165x.webp?v=1727752017"
  },
  {
    id: 34,
    name: "Michael Basketball",
    price: 89.90,
    category: "Estampadas",
    image: "https://down-br.img.susercontent.com/file/sg-11134201-7renf-m8b6fqxpnlpl02"
  },
  {
    id: 35,
    name: "Corteiz Alcatraz Jersey",
    price: 249.90,
    category: "Streetwear",
    image: "https://droper-lapse.us-southeast-1.linodeobjects.com/20250910180558357-380.webp"
  }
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
});


function App() {
  const [page, setPage] = useState("inicio");
  const [cart, setCart] = useState([]);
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

  const money = (value) =>
  (Number(value) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  function updateDesign(field, value) {
    setDesigns((old) => ({
      ...old,
      [side]: { ...old[side], [field]: value },
    }));
  }

  function addToCart(product, custom = false) {
    setCart((old) => [
      ...old,
      {
        ...product,
        size,
        color: custom ? color : product.color || color,
        custom: custom
          ? {
              frente: { ...designs.frente },
              costas: { ...designs.costas },
            }
          : null,
      },
    ]);
    setSelected(null);
    setNotice("Produto adicionado à sacola!");
    window.setTimeout(() => setNotice(""), 2500);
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

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("inicio")}>
          <span>F</span>ASHION<span className="purple">CUSTOM.</span>
        </button>

        <nav>
          <button onClick={() => setPage("inicio")}>Início</button>
          <button onClick={() => setPage("loja")}>Loja</button>
          <button onClick={() => setPage("personalizar")}>Personalizar</button>
        </nav>

        <button className="cart-button" onClick={() => setPage("carrinho")}>
          SACOLA <span>{cart.length}</span>
        </button>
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
                <button className="primary" onClick={() => setPage("personalizar")}>CRIAR MINHA ROUPA ↗</button>
                <button className="secondary" onClick={() => setPage("loja")}>EXPLORAR LOJA</button>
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
              <button className="text-button" onClick={() => setPage("loja")}>VER TODAS ↗</button>
            </div>
            <ProductGrid products={products.slice(0, 3)} onSelect={setSelected} money={money} />
          </section>
        </> 

        
      )}

      {page === "loja" && (
        <section className="section page-section">
          <span className="eyebrow">ENCONTRE SEU ESTILO</span>
          <h2>NOSSA <span>LOJA.</span></h2>
          <p className="muted">Escolha uma peça e deixe ela com a sua cara.</p>
          <ProductGrid products={products} onSelect={setSelected} money={money} />
        </section>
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
  <label>AJUSTAR TAMANHO</label>

  {design.image && (
    <div>
      <p>Estampa</p>
      <button onClick={() =>
        updateDesign("imageScale", Math.max(0.3, design.imageScale - 0.1))
      }>
        −
      </button>

      <button onClick={() =>
        updateDesign("imageScale", Math.min(3, design.imageScale + 0.1))
      }>
        +
      </button>
    </div>
  )}

  {design.text && (
    <div>
      <p>Texto</p>
      <button onClick={() =>
        updateDesign("textScale", Math.max(0.5, design.textScale - 0.1))
      }>
        −
      </button>

      <button onClick={() =>
        updateDesign("textScale", Math.min(3, design.textScale + 0.1))
      }>
        +
      </button>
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
        <section className="section page-section">
          <span className="eyebrow">SUAS ESCOLHAS</span>
          <h2>MINHA <span>SACOLA.</span></h2>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Sua sacola ainda está vazia.</p>
              <button className="primary" onClick={() => setPage("loja")}>EXPLORAR PEÇAS</button>
            </div>
          ) : (
            <div className="cart-list">
              {cart.map((item, i) => (
                <div className="cart-item" key={`${item.id}-${i}`}>
                  <div className="cart-color" style={{ background: item.color || "#7650d8" }} />
                  <div>
                    <b>{item.name}</b>
                    <small>Tamanho: {item.size}</small>
                    {item.custom && (
                      <small>
                        Frente: {item.custom.frente.text || "Sem texto"} ·
                        Costas: {item.custom.costas.text || "Sem texto"} ·
                        {item.custom.frente.image || item.custom.costas.image ? "Com imagem" : "Sem imagem"}
                      </small>
                    )}
                  </div>
                  <strong>{money(item.price)}</strong>
                  <button className="remove" aria-label="Remover produto" onClick={() => setCart((old) => old.filter((_, index) => index !== i))}>×</button>
                </div>
              ))}
              <div className="cart-total"><span>TOTAL</span><strong>{money(total)}</strong></div>
              <p className="muted">Demonstração: checkout e pagamento ainda serão implementados.</p>
            </div>
          )}
        </section>
      )}

      <footer>
        <b>FASHION CUSTOM.</b>
        <span>FEITO PRA SER DIFERENTE. © 2026</span>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>×</button>
            <img src={selected.image} alt={selected.name} />
            <div>
              <span className="eyebrow">FASHION CUSTOM</span>
              <h2>{selected.name}</h2>
              <strong>{money(selected.price)}</strong>
              <label>TAMANHO</label>
              <div className="sizes">
                {["P", "M", "G", "GG"].map((s) => (
                  <button key={s} className={size === s ? "chosen" : ""} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <button className="primary full" onClick={() => addToCart(selected)}>ADICIONAR À SACOLA</button>
              <button className="secondary full" onClick={() => { setSelected(null); setPage("personalizar"); }}>PERSONALIZAR UMA CAMISETA</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductGrid({ products, onSelect, money }) {
  return (
    <div className="product-grid">
      {products.map((product, i) => (
        <article className="product-card" key={product.id}>
          <button className="product-image" onClick={() => onSelect(product)}>
            <img src={product.image} alt={product.name} />
            {i === 0 && <span className="tag">MAIS PEDIDO</span>}
            <span className="quick-view">VER PEÇA ↗</span>
          </button>
          <div className="product-info">
            <div><h3>{product.name}</h3><p>{product.category}</p></div>
            <strong>{money(product.price)}</strong>
          </div>
        </article>
      ))}
    </div>
  );
}

export default App;
