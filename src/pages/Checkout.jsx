import { useState } from "react";
import Img from "../components/Img.jsx";
import { PAYMENTS, SHIPPING, calcTotals, installment, money } from "../utils.js";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  cep: "",
  street: "",
  number: "",
  district: "",
  city: "",
  uf: "",
};

const maskCep = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
};

const maskPhone = (value) => {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

export default function Checkout({ cart, coupon, onConfirm, go }) {
  const [form, setForm] = useState(EMPTY);
  const [shippingId, setShippingId] = useState("padrao");
  const [payment, setPayment] = useState("pix");
  const [errors, setErrors] = useState({});
  const [cepStatus, setCepStatus] = useState("");

  const totals = calcTotals(cart, coupon, shippingId, payment);

  if (cart.length === 0) {
    return (
      <section className="section page-section">
        <span className="eyebrow">FINALIZAR</span>
        <h2>
          SACOLA <span>VAZIA.</span>
        </h2>
        <div className="empty-state">
          <p>Adicione peças à sacola para finalizar a compra.</p>
          <button className="primary" onClick={() => go("loja")}>
            EXPLORAR PEÇAS
          </button>
        </div>
      </section>
    );
  }

  function setField(field, value) {
    setForm((old) => ({ ...old, [field]: value }));
    if (errors[field]) setErrors((old) => ({ ...old, [field]: "" }));
  }

  // Busca o endereço pelo CEP (serviço gratuito ViaCEP). Se falhar, a pessoa digita manualmente.
  async function lookupCep(cepValue) {
    const digits = cepValue.replace(/\D/g, "");
    if (digits.length !== 8) return;
    setCepStatus("Buscando endereço...");
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 6000);
      const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: controller.signal });
      window.clearTimeout(timer);
      const data = await response.json();
      if (data.erro) {
        setCepStatus("CEP não encontrado. Preencha o endereço manualmente.");
        return;
      }
      setForm((old) => ({
        ...old,
        street: data.logradouro || old.street,
        district: data.bairro || old.district,
        city: data.localidade || old.city,
        uf: data.uf || old.uf,
      }));
      setErrors((old) => ({ ...old, cep: "", street: "", district: "", city: "", uf: "" }));
      setCepStatus("Endereço encontrado ✓");
    } catch {
      setCepStatus("Não foi possível buscar o CEP agora. Preencha manualmente.");
    }
  }

  function validate() {
    const e = {};
    if (form.name.trim().split(" ").filter(Boolean).length < 2) e.name = "Informe nome e sobrenome.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Informe um e-mail válido.";
    if (form.cep.replace(/\D/g, "").length !== 8) e.cep = "CEP com 8 números.";
    if (!form.street.trim()) e.street = "Informe a rua.";
    if (!form.number.trim()) e.number = "Informe o número.";
    if (!form.district.trim()) e.district = "Informe o bairro.";
    if (!form.city.trim()) e.city = "Informe a cidade.";
    if (form.uf.trim().length !== 2) e.uf = "UF com 2 letras.";
    return e;
  }

  function submit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      window.setTimeout(() => document.querySelector(".field.has-error input")?.focus(), 0);
      return;
    }

    const shipping = SHIPPING.find((s) => s.id === shippingId);
    const method = PAYMENTS.find((p) => p.id === payment);
    onConfirm({
      number: `FC-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("pt-BR"),
      customer: { name: form.name.trim(), email: form.email.trim() },
      address: `${form.street.trim()}, ${form.number.trim()} — ${form.district.trim()}, ${form.city.trim()}/${form.uf
        .trim()
        .toUpperCase()} · CEP ${form.cep}`,
      items: cart,
      coupon,
      totals,
      shipping,
      method,
    });
  }

  const field = (name, label, props = {}) => (
    <label className={errors[name] ? "field has-error" : "field"}>
      <span>{label}</span>
      <input
        value={form[name]}
        onChange={(e) => setField(name, props.mask ? props.mask(e.target.value) : e.target.value)}
        {...props.input}
      />
      {errors[name] && <small className="error-text">{errors[name]}</small>}
    </label>
  );

  return (
    <section className="section page-section">
      <span className="eyebrow">ÚLTIMO PASSO</span>
      <h2>
        FINALIZAR <span>COMPRA.</span>
      </h2>
      <p className="muted">Compra de demonstração: nenhum pagamento real é feito e nenhum dado é enviado.</p>

      <form className="checkout-layout" onSubmit={submit} noValidate>
        <div className="checkout-form">
          <fieldset>
            <legend>01 — SEUS DADOS</legend>
            {field("name", "Nome completo", { input: { autoComplete: "name", placeholder: "Maria Silva" } })}
            <div className="field-row">
              {field("email", "E-mail", {
                input: { type: "email", autoComplete: "email", placeholder: "voce@email.com" },
              })}
              {field("phone", "Telefone (opcional)", {
                mask: maskPhone,
                input: { inputMode: "tel", autoComplete: "tel", placeholder: "(16) 99999-9999" },
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend>02 — ENTREGA</legend>
            <div className="field-row">
              {field("cep", "CEP", {
                mask: (v) => {
                  const masked = maskCep(v);
                  if (masked.length === 9) lookupCep(masked);
                  return masked;
                },
                input: { inputMode: "numeric", autoComplete: "postal-code", placeholder: "00000-000" },
              })}
              <div className="cep-status">{cepStatus}</div>
            </div>
            {field("street", "Rua / Avenida", { input: { autoComplete: "address-line1" } })}
            <div className="field-row">
              {field("number", "Número", { input: { inputMode: "numeric" } })}
              {field("district", "Bairro")}
            </div>
            <div className="field-row">
              {field("city", "Cidade")}
              {field("uf", "UF", { mask: (v) => v.toUpperCase().slice(0, 2), input: { placeholder: "SP" } })}
            </div>

            <div className="choice-list" role="radiogroup" aria-label="Tipo de entrega">
              {SHIPPING.map((s) => {
                const free = totals.freeShipping && s.id === "padrao";
                return (
                  <label key={s.id} className={shippingId === s.id ? "choice active" : "choice"}>
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingId === s.id}
                      onChange={() => setShippingId(s.id)}
                    />
                    <span>
                      <b>{s.name}</b>
                      <small>{s.days}</small>
                    </span>
                    <strong>{free ? "Grátis" : money(s.price)}</strong>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend>03 — PAGAMENTO</legend>
            <div className="choice-list" role="radiogroup" aria-label="Forma de pagamento">
              {PAYMENTS.map((p) => (
                <label key={p.id} className={payment === p.id ? "choice active" : "choice"}>
                  <input type="radio" name="payment" checked={payment === p.id} onChange={() => setPayment(p.id)} />
                  <span>
                    <b>{p.name}</b>
                    <small>{p.note}</small>
                  </span>
                </label>
              ))}
            </div>
            <small className="muted">Nesta demonstração não pedimos dados de cartão.</small>
          </fieldset>
        </div>

        <aside className="summary">
          <h3>SEU PEDIDO</h3>
          <div className="mini-items">
            {cart.map((item) => (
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
          {totals.pixDiscount > 0 && (
            <div className="sum-line discount">
              <span>Pix (5%)</span>
              <strong>− {money(totals.pixDiscount)}</strong>
            </div>
          )}
          <div className="sum-line">
            <span>Frete</span>
            <strong>{totals.shipping === 0 ? "Grátis" : money(totals.shipping)}</strong>
          </div>
          <div className="sum-line total">
            <span>TOTAL</span>
            <strong>{money(totals.total)}</strong>
          </div>
          {payment === "cartao" && <small className="muted">3x de {installment(totals.total)} sem juros</small>}

          <button type="submit" className="primary full">
            CONFIRMAR PEDIDO ↗
          </button>
          <button type="button" className="secondary full" onClick={() => go("carrinho")}>
            VOLTAR PARA A SACOLA
          </button>
        </aside>
      </form>
    </section>
  );
}
