export default function Footer({ go }) {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <b>FASHION CUSTOM.</b>
          <p>Streetwear e camisetas personalizadas. Crie, personalize e mostre a sua identidade.</p>
        </div>

        <div>
          <h4>NAVEGUE</h4>
          <button onClick={() => go("inicio")}>Início</button>
          <button onClick={() => go("loja")}>Loja</button>
          <button onClick={() => go("personalizar")}>Personalizar</button>
          <button onClick={() => go("favoritos")}>Favoritos</button>
          <button onClick={() => go("carrinho")}>Sacola</button>
        </div>

        <div>
          <h4>COMPRE COM CALMA</h4>
          <span>Frete grátis acima de R$ 299</span>
          <span>3x sem juros no cartão</span>
          <span>5% de desconto no Pix</span>
          <span>Troca em até 30 dias</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>FEITO PRA SER DIFERENTE. © 2026</span>
        <span>Projeto de TCC · loja de demonstração, nenhuma compra é real</span>
      </div>
    </footer>
  );
}
