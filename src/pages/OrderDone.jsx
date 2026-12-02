import Img from "../components/Img.jsx";
import { money } from "../utils.js";

const PAYMENT_TEXT = {
  pix: "Pagamento via Pix: em uma loja real, o QR Code apareceria aqui para você pagar na hora.",
  cartao: "Pagamento no cartão: em uma loja real, a operadora aprovaria a compra em instantes.",
  boleto: "Pagamento via boleto: em uma loja real, o boleto seria gerado aqui, com vencimento em 3 dias.",
};

export default function OrderDone({ order, go }) {
  if (!order) {
    return (
      <section className="section page-section">
        <div className="empty-state">
          <p>Nenhum pedido recente.</p>
          <button className="primary" onClick={() => go("loja")}>
            EXPLORAR PEÇAS
          </button>
        </div>
      </section>
    );
  }

  const { totals } = order;

  return (
    <section className="section page-section order-done">
      <div className="order-check" aria-hidden="true">
        ✓
      </div>
      <span className="eyebrow">PEDIDO CONFIRMADO</span>
      <h2>
        VALEU, <span>{order.customer.name.split(" ")[0].toUpperCase()}!</span>
      </h2>
      <p className="muted">
        Pedido <b className="order-number">{order.number}</b> · {order.date}
      </p>
      <p className="muted">Enviamos (de mentira) a confirmação para {order.customer.email}.</p>

      <div className="order-card">
        <div className="order-items">
          {order.items.map((item) => (
            <div className="mini-item" key={item.key}>
              {item.image ? (
                <Img src={item.image} alt={item.name} />
              ) : (
                <span className="mini-color" style={{ background: item.color || "#7650d8" }} />
              )}
              <span>
                {item.name}
                <small>
                  Tam. {item.size} · {item.qty}x
                </small>
              </span>
              <strong>{money(item.price * item.qty)}</strong>
            </div>
          ))}
        </div>

        <div className="order-meta">
          <div>
            <small>ENTREGA</small>
            <p>{order.address}</p>
            <p>
              {order.shipping.name} · {order.shipping.days}
            </p>
          </div>
          <div>
            <small>PAGAMENTO</small>
            <p>{order.method.name}</p>
            <p className="muted">{PAYMENT_TEXT[order.method.id]}</p>
          </div>
        </div>

        <div className="sum-line total">
          <span>TOTAL</span>
          <strong>{money(totals.total)}</strong>
        </div>
      </div>

      <p className="muted">Esta é uma compra de demonstração do projeto. Nenhum pagamento foi cobrado.</p>
      <div className="hero-actions">
        <button className="primary" onClick={() => go("loja")}>
          CONTINUAR COMPRANDO
        </button>
        <button className="secondary" onClick={() => go("personalizar")}>
          CRIAR MINHA ROUPA
        </button>
      </div>
    </section>
  );
}
