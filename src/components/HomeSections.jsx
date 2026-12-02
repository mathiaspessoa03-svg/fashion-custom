import { useState } from "react";
import Img from "./Img.jsx";
import { categories, products } from "../data/products.js";

// Faixa com as vantagens da loja
export function Benefits() {
  const items = [
    ["✳", "FRETE GRÁTIS", "em compras acima de R$ 299"],
    ["✳", "3X SEM JUROS", "no cartão de crédito"],
    ["✳", "5% OFF NO PIX", "desconto automático"],
    ["✳", "TROCA FÁCIL", "até 30 dias depois da compra"],
  ];
  return (
    <section className="benefits">
      {items.map(([icon, title, text]) => (
        <div className="benefit" key={title}>
          <span aria-hidden="true">{icon}</span>
          <div>
            <b>{title}</b>
            <small>{text}</small>
          </div>
        </div>
      ))}
    </section>
  );
}

// Cartões de categoria: clicar leva para a loja já filtrada
export function Categories({ onPick }) {
  const list = categories.filter((c) => c !== "Todas");
  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">NAVEGUE POR ESTILO</span>
          <h2>
            COMPRE POR <span>CATEGORIA.</span>
          </h2>
        </div>
      </div>

      <div className="category-grid">
        {list.map((c) => {
          const inCategory = products.filter((p) => p.category === c);
          return (
            <button className="category-card" key={c} onClick={() => onPick(c)}>
              <Img src={inCategory[0].image} alt="" />
              <span className="category-name">{c.toUpperCase()}</span>
              <span className="category-count">
                {inCategory.length} {inCategory.length === 1 ? "peça" : "peças"} ↗
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// Explica o diferencial da loja em 3 passos
export function HowItWorks({ onStart }) {
  const steps = [
    ["01", "ESCOLHA A BASE", "Selecione a cor e o tamanho da camiseta no estúdio criativo."],
    ["02", "CRIE A ARTE", "Escreva um texto, escolha a fonte e envie a sua estampa. Arraste para posicionar."],
    ["03", "RECEBA EM CASA", "Confira a frente e as costas, adicione à sacola e finalize o pedido."],
  ];
  return (
    <section className="section how">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SEU ESTILO, SUAS REGRAS</span>
          <h2>
            COMO <span>FUNCIONA.</span>
          </h2>
        </div>
        <button className="text-button" onClick={onStart}>
          COMEÇAR A CRIAR ↗
        </button>
      </div>

      <div className="steps">
        {steps.map(([n, title, text]) => (
          <div className="step" key={n}>
            <span className="step-number">{n}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// Cadastro de e-mail (demonstração: o e-mail não é enviado para lugar nenhum)
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    setEmail("");
  }

  return (
    <section className="newsletter">
      <div>
        <span className="eyebrow">FIQUE POR DENTRO</span>
        <h2>
          ENTRE PARA A <span>CREW.</span>
        </h2>
        <p>Receba lançamentos e cupons em primeira mão. Use FASHION10 e ganhe 10% na sua primeira compra.</p>
      </div>

      <form onSubmit={submit} noValidate>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("");
          }}
          placeholder="seu@email.com"
          aria-label="Seu e-mail"
        />
        <button className="primary" type="submit">
          QUERO RECEBER
        </button>
        {status === "ok" && <small className="ok-text">Pronto! Você está na lista (demonstração).</small>}
        {status === "error" && <small className="error-text">Digite um e-mail válido.</small>}
      </form>
    </section>
  );
}
