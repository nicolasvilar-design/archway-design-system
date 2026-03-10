#!/usr/bin/env node
const FIGMA_TOKEN   = process.env.FIGMA_API_KEY;
const GITHUB_PAT    = process.env.FIGMA_WEBHOOK_PAT;
const FIGMA_TEAM_ID = "1180156850377231464";
const GITHUB_REPO   = "nicolasvilar-design/archway-design-system";
const PASSCODE      = "archway-figma-webhook-2026";
const endpoint      = `https://api.github.com/repos/${GITHUB_REPO}/dispatches`;

if (!FIGMA_TOKEN || !GITHUB_PAT) { console.error("❌ Faltan env vars"); process.exit(1); }

console.log("👥 Team ID:", FIGMA_TEAM_ID);
console.log("🎯 Endpoint:", endpoint);

for (const event_type of ["FILE_UPDATE", "FILE_VERSION_UPDATE"]) {
  console.log(`\n🔄 Intentando ${event_type}...`);
  const res = await fetch("https://api.figma.com/v2/webhooks", {
    method: "POST",
    headers: { "X-Figma-Token": FIGMA_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({ event_type, team_id: FIGMA_TEAM_ID, endpoint, passcode: PASSCODE, description: "Archway DS sync" }),
  });
  const data = await res.json();
  if (res.ok) { console.log("✅ Webhook registrado:", JSON.stringify(data, null, 2)); break; }
  else console.error("❌ Error:", JSON.stringify(data, null, 2));
}
