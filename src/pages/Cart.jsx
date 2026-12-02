import { useState } from "react";
import Img from "../components/Img.jsx";
import { COUPONS, FREE_SHIPPING_FROM, calcTotals, installment, money } from "../utils.js";

export default function Cart({ cart, setCart, coupon, setCoupon, go }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const totals = calcTotals(cart, coupon);
  const missingForFree = Math.max(0, FREE_SHIPPING_FROM - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / FREE_SHIPPING_FROM) * 100);

  function changeQty(key, delta) {
    setCart((old) =>
      old.map((item) => (item.key === key ? { ...item, qty: Math.min(10, Math.max(1, item.qty + delta)) } : item))
    );
  }

  function removeItem(key) {
    setCart((old) => old.filter((item) => item.key !== key));
  }

  function applyCoupon(event) {
    event.preventDefault();
    const typed = code.trim().toUpperCase();
    if (!typed) return;
    if (COUPONS[typed]) {
      setCoupon(typed);
      setMessage(`Cupom ${typed} aplicado: ${COUPONS[typed].label}.`);
      setCode("");
    } else {
      setMessage("Cupom inválido. Tente FASHION10.");
    }
  }

  function removeCoupon() {
    setCoupon("");
    setMessage("");
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">SUAS ESCOLHAS</span>
      <h2>
        MINHA <span>SACOLA.</span>
      </h2>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p>Sua sacola ainda está vazia.</p>
          <button className="primary" onClick={() => go("loja")}>
            EXPLORAR PEÇAS
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.key}>
                {item.image ? (
                  <Img className="cart-thumb" src={item.image} alt={item.name} />
                ) : (
                  <div className="cart-color" style={{ background: item.color || "#7650d8" }} />
                )}

                <div className="cart-info">
                  <b>{item.name}</b>
                  <small>Tamanho: {item.size}</small>
                  {item.custom && (
                    <small>
                      Frente: {item.custom.frente.text || "Sem texto"} · Costas: {item.custom.costas.text || "Sem texto"}{" "}
                      · {item.custom.frente.image || item.custom.costas.image ? "Com imagem" : "Sem imagem"}
                    </small>
                  )}
                  <div className="qty">
                    <button aria-label="Diminuir quantidade" onClick={() => changeQty(item.key, -1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button aria-label="Aumentar quantidade" onClick={() => changeQty(item.key, 1)}>
                      +
                    </button>
                  </div>
                </div>

                <strong>{money(item.price * item.qty)}</strong>
                <button className="remove" aria-label={`Remover ${item.name}`} onClick={() => removeItem(item.key)}>
                  ×
                </button>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>RESUMO DO PEDIDO</h3>

            <div className="free-ship">
              {totals.freeShipping ? (
                <p>✦ Você ganhou frete grátis (padrão)!</p>
              ) : (
                <p>
                  Faltam <b>{money(missingForFree)}</b> para o frete grátis.
                </p>
              )}
              <div className="bar">
                <span style={{ width: `${totals.freeShipping ? 100 : progress}%` }} />
              </div>
            </div>

            <form className="coupon" onSubmit={applyCoupon}>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Cupom de desconto"
                aria-label="Cupom de desconto"
              />
              <button type="submit">APLICAR</button>
            </form>
            {message && <small className="coupon-message">{message}</small>}
            {coupon && (
              <button className="clear-button" onClick={removeCoupon}>
                REMOVER CUPOM {coupon} ×
              </button>
            )}

            <div className="sum-line">
              <span>Subtotal</span>
              <strong>{money(totals.subtotal)}</strong>
            </div>
            {totals.couponDiscount > 0 && (
              <div className="sum-line discount">
                <span>Cupom {coupon}</span>
                <strong>− {money(totals.couponDiscount)}</strong>
              </div>
            )}
            <div className="sum-line">
              <span>Frete (padrão)</span>
              <strong>{totals.shipping === 0 ? "Grátis" : money(totals.shipping)}</strong>
            </div>
            <div className="sum-line total">
              <span>TOTAL</span>
              <strong>{money(totals.total)}</strong>
            </div>
            <small className="muted">
              ou 3x de {installment(totals.total)} sem juros · Pix com 5% de desconto
            </small>

            <button className="primary full" onClick={() => go("checkout")}>
              FINALIZAR COMPRA ↗
            </button>
            <button className="secondary full" onClick={() => go("loja")}>
              CONTINUAR COMPRANDO
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
