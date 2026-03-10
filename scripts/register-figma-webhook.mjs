#!/usr/bin/env node
// scripts/register-figma-webhook.mjs
// Registra el webhook de Figma → GitHub
// Correr UNA SOLA VEZ: node scripts/register-figma-webhook.mjs

const FIGMA_TOKEN   = process.env.FIGMA_API_KEY;
const GITHUB_PAT    = process.env.FIGMA_WEBHOOK_PAT;
const FIGMA_FILE_ID = process.env.FIGMA_FILE_ID || "Us1oNLc2wgmgG3aMuT5dJv";
const GITHUB_REPO   = "nicolasvilar-design/archway-design-system";
const PASSCODE      = "archway-figma-webhook-2026";

if (!FIGMA_TOKEN || !GITHUB_PAT) {
  console.error("❌ Necesitás FIGMA_API_KEY y FIGMA_WEBHOOK_PAT");
  process.exit(1);
}

// El endpoint del webhook es la GitHub API que dispara repository_dispatch
// Figma llama a este endpoint → GitHub corre el Action automáticamente
//
// IMPORTANTE: Figma webhooks requieren un endpoint que responda HTTP 200.
// GitHub's repository_dispatch acepta POST con Authorization header.
// Usamos un intermediario simple via GitHub Actions API.

async function registerWebhook() {
  console.log("🔗 Registrando webhook de Figma...");
  console.log(`📁 File ID: ${FIGMA_FILE_ID}`);

  // Endpoint que Figma va a llamar
  // Este endpoint de GitHub acepta el POST de Figma y dispara el Action
  const endpoint = `https://api.github.com/repos/${GITHUB_REPO}/dispatches`;

  const body = {
    event_type: "FILE_UPDATE",
    endpoint: endpoint,
    passcode: PASSCODE,
    description: `Archway DS — sync tokens on Figma file update`,
  };

  // Intentar primero con file_id (más específico)
  const res = await fetch("https://api.figma.com/v2/webhooks", {
    method: "POST",
    headers: {
      "X-Figma-Token": FIGMA_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error("❌ Error al registrar webhook:", JSON.stringify(data, null, 2));

    // Si falla con FILE_UPDATE, intentar con FILE_VERSION_UPDATE
    console.log("🔄 Intentando con FILE_VERSION_UPDATE...");
    const body2 = { ...body, event_type: "FILE_VERSION_UPDATE" };
    const res2 = await fetch("https://api.figma.com/v2/webhooks", {
      method: "POST",
      headers: {
        "X-Figma-Token": FIGMA_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body2),
    });
    const data2 = await res2.json();
    if (!res2.ok) {
      console.error("❌ Error:", JSON.stringify(data2, null, 2));
      process.exit(1);
    }
    console.log("✅ Webhook registrado con FILE_VERSION_UPDATE:", data2);
    return data2;
  }

  console.log("✅ Webhook registrado:", JSON.stringify(data, null, 2));
  return data;
}

async function listWebhooks() {
  console.log("\n📋 Webhooks existentes...");
  const res = await fetch("https://api.figma.com/v2/webhooks", {
    headers: { "X-Figma-Token": FIGMA_TOKEN },
  });
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}

await listWebhooks();
await registerWebhook();
await listWebhooks();
