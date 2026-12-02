# Fashion Custom

Loja virtual de streetwear com **estúdio de personalização de camisetas**. Projeto de TCC feito com React + Vite.

> Loja de demonstração: nenhum pagamento é real e nenhum dado é enviado para servidor.

## O que o site tem

- **Início**: banner, peças em destaque, vantagens da loja, compra por categoria, "como funciona" e newsletter.
- **Loja**: 35 peças com busca (ignora acentos), filtro por categoria, ordenação por preço ou nome e botão de favoritar.
- **Favoritos**: lista das peças marcadas com ♡.
- **Personalizar**: estúdio para criar a camiseta — cor, tamanho, texto (com 4 fontes e cores), envio de estampa, arrastar e ajustar tamanho, frente e costas.
- **Sacola**: quantidade, remover, cupom de desconto (`FASHION10` dá 10%; `FRETEGRATIS` zera o frete padrão), barra de frete grátis e parcelamento.
- **Finalizar compra**: formulário com validação, busca de endereço pelo CEP (ViaCEP), frete padrão ou expresso, pagamento por Pix (5% off), cartão ou boleto.
- **Pedido confirmado**: resumo do pedido com número.
- A sacola, os favoritos e o cupom ficam salvos no navegador (continuam ao recarregar a página).

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a versão final: `npm run build`.

## Estrutura

```
src/
  App.jsx                  estados principais, navegação entre páginas e estúdio de personalização
  data/products.js         catálogo de produtos (para adicionar uma peça, copie um bloco)
  utils.js                 dinheiro, cálculo de frete/descontos, cupons, salvar no navegador
  pages/                   Shop, Favorites, Cart, Checkout, OrderDone
  components/              ProductGrid, HomeSections, Footer, Img
  App.css  extras.css      estilos (extras.css tem as telas novas)
```

## Regras da loja (em `src/utils.js`)

| Regra | Valor |
| --- | --- |
| Frete padrão grátis a partir de | R$ 299,00 |
| Frete padrão / expresso | R$ 19,90 / R$ 34,90 |
| Desconto no Pix | 5% |
| Cupons | `FASHION10` (10%), `FRETEGRATIS` |
