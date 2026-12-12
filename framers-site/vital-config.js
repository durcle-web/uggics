/* Vital App: preço e checkout usados pela landing (/) e pelo quiz (/quiz).
 * Mude aqui e as duas páginas mudam juntas. */
window.VITAL_CONFIG = {
  // Preço mostrado nas páginas (e valor do evento InitiateCheckout do pixel).
  PRECO: "$11.99",
  // Link do checkout, usado por todos os botões de compra.
  CHECKOUT_URL: "https://pay.cakto.com.br/3dcs87m_1443357",
  // Dias de garantia. null esconde a linha da garantia e a pergunta de reembolso.
  GARANTIA_DIAS: null,
  // Onde o reembolso é feito (ex.: "Cakto").
  PLATAFORMA: "",
};
window.VITAL_VALOR = parseFloat(String(window.VITAL_CONFIG.PRECO).replace(/[^0-9.]/g, "")) || 0;
