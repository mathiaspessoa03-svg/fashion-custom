// Funções de apoio usadas em várias partes da loja.

export const money = (value) =>
  (Number(value) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

const round2 = (n) => Math.round(n * 100) / 100;

// ---------- Regras da loja (demonstração) ----------
export const FREE_SHIPPING_FROM = 299; // frete padrão grátis a partir deste valor
export const PIX_DISCOUNT = 0.05; // 5% de desconto no Pix

export const COUPONS = {
  FASHION10: { label: "10% de desconto", percent: 10 },
  FRETEGRATIS: { label: "Frete padrão grátis", freeShipping: true },
};

export const SHIPPING = [
  { id: "padrao", name: "Padrão", days: "5 a 8 dias úteis", price: 19.9 },
  { id: "expresso", name: "Expresso", days: "2 a 3 dias úteis", price: 34.9 },
];

export const PAYMENTS = [
  { id: "pix", name: "Pix", note: "5% de desconto" },
  { id: "cartao", name: "Cartão de crédito", note: "até 3x sem juros" },
  { id: "boleto", name: "Boleto", note: "vence em 3 dias" },
];

// Calcula subtotal, descontos, frete e total de uma sacola.
export function calcTotals(cart, couponCode = "", shippingId = "padrao", payment = null) {
  const subtotal = round2(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  const coupon = COUPONS[couponCode] || null;
  const couponDiscount = coupon?.percent ? round2((subtotal * coupon.percent) / 100) : 0;
  const afterCoupon = subtotal - couponDiscount;
  const pixDiscount = payment === "pix" ? round2(afterCoupon * PIX_DISCOUNT) : 0;

  const chosen = SHIPPING.find((s) => s.id === shippingId) || SHIPPING[0];
  const freeShipping = subtotal >= FREE_SHIPPING_FROM || Boolean(coupon?.freeShipping);
  let shipping = chosen.price;
  if (cart.length === 0) shipping = 0;
  else if (freeShipping && chosen.id === "padrao") shipping = 0;

  const total = round2(afterCoupon - pixDiscount + shipping);
  return { subtotal, couponDiscount, pixDiscount, shipping, freeShipping, total };
}

export const installment = (total, times = 3) => money(total / times);

// ---------- Guardar dados no navegador (localStorage) ----------
export function loadStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStored(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Se o navegador não deixar salvar (ex.: imagem grande demais), o site continua funcionando.
  }
}

// Tira acentos e deixa minúsculo, para a busca achar "moletom" mesmo digitando "Moletóm".
export const normalize = (text) =>
  String(text || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Foto de reserva caso o link de uma imagem pare de funcionar.
export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">' +
      '<rect width="400" height="500" fill="#1d1925"/>' +
      '<path d="M140 150 L170 135 Q200 170 230 135 L260 150 L320 185 L295 240 L268 226 L268 370 L132 370 L132 226 L105 240 L80 185 Z" fill="#2c2438" stroke="#9147ff" stroke-width="3"/>' +
      '<text x="200" y="430" fill="#a39bab" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle" letter-spacing="3">FASHION CUSTOM</text>' +
      "</svg>"
  );
