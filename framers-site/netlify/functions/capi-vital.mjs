// POST /.netlify/functions/capi-vital: API de Conversões do VITAL APP
// (landing, páginas do funil, app e 404). Quem chama é /vital-pixel.js.
//
// Pixel 2220169701931897 (ou a variável META_VITAL_PIXEL_ID).
// Para ligar: crie a variável META_VITAL_CAPI_TOKEN no painel da Netlify (veja LEIA-ME-vital-app.md).
// A lógica fica em ../lib/capi-handler.mjs.

import { criarCapi } from "../lib/capi-handler.mjs";

export default criarCapi({
  pixelId: () => process.env.META_VITAL_PIXEL_ID || "2220169701931897",
  // Aceita também o nome que foi usado no painel da Netlify (META_CAPI_TOKEN_VITAL).
  token: () => process.env.META_VITAL_CAPI_TOKEN || process.env.META_CAPI_TOKEN_VITAL,
  eventos: ["PageView", "ViewContent", "Lead", "InitiateCheckout"],
});
