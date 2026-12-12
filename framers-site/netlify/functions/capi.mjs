// POST /.netlify/functions/capi: API de Conversões do SITE DE OFERTAS (/ofertas).
//
// Pixel 1931454464880959 (ou a variável META_PIXEL_ID).
// Para ligar: crie a variável META_CAPI_TOKEN no painel da Netlify (veja LEIA-ME-site-ofertas.md).
// A lógica fica em ../lib/capi-handler.mjs.

import { criarCapi } from "../lib/capi-handler.mjs";

export default criarCapi({
  pixelId: () => process.env.META_PIXEL_ID || "1931454464880959",
  token: () => process.env.META_CAPI_TOKEN,
  eventos: ["PageView", "Lead"],
});
