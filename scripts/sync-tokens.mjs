// scripts/sync-tokens.mjs
// Archway Design System — Sync desde Figma
// Usa /v1/files (file_content:read) — compatible con todos los planes de Figma
// NO requiere file_variables:read

import fs from "fs";

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_ID = process.env.FIGMA_FILE_ID || "Us1oNLc2wgmgG3aMuT5dJv";

if (!FIGMA_API_KEY) {
  console.error("❌ FIGMA_API_KEY no está definido");
  process.exit(1);
}

// ─── Fetch ───────────────────────────────────────────────────────────────────

async function fetchFigmaFile() {
  console.log("🎨 Conectando a Figma...");
  const res = await fetch(
    `https://api.figma.com/v1/files/${FIGMA_FILE_ID}?depth=4`,
    { headers: { "X-Figma-Token": FIGMA_API_KEY } }
  );
  if (!res.ok) {
    const err = await res.text();
    console.error("❌ Error al conectar con Figma:", err);
    process.exit(1);
  }
  const data = await res.json();
  console.log(`✅ Archivo obtenido: "${data.name}"`);
  return data;
}

// ─── Extract colors from Figma node tree ────────────────────────────────────

function extractColorsFromNodes(document) {
  const colors = {};

  function walk(node) {
    if (node.type === "INSTANCE" && node.name === "Color Guide / Swatch") {
      // componentProperties comes as an object { "Title#320:0": { value, type }, ... }
      const props = node.componentProperties || {};
      const entries = typeof props === "object" && !Array.isArray(props)
        ? Object.entries(props)
        : [];

      let title = null;
      let hex   = null;

      for (const [key, val] of entries) {
        if (key.startsWith("Title"))       title = val?.value;
        if (key.startsWith("Description")) hex   = val?.value;
      }

      if (title && hex && /^#[0-9A-Fa-f]{6}$/i.test(hex.trim())) {
        const key = title.toLowerCase()
          .replace(/mcdonald's\s*/gi, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        colors[key] = hex.trim().toUpperCase();
      }
    }
    if (node.children) node.children.forEach(walk);
  }

  walk(document);
  return colors;
}

// ─── Base tokens (fuente de verdad extraída via MCP) ─────────────────────────

const BASE_COLORS = {
  "gold-brand": "#FFBC0D", "red-brand": "#DB0007",
  "black-brand": "#292929", "white": "#FFFFFF",
  "gold-50": "#FFF8E7", "gold-100": "#FFF5DB", "gold-200": "#FFE7A8",
  "gold-300": "#FFD976", "gold-400": "#FFCB43", "gold-500": "#FFBC0D",
  "gold-600": "#DB9E00", "gold-700": "#A87A00", "gold-800": "#755500", "gold-900": "#423000",
  "red-50": "#FFF0F0", "red-100": "#FFDBDC", "red-200": "#FFA9AB",
  "red-300": "#FF757A", "red-400": "#FF4248", "red-500": "#FF1017",
  "red-600": "#DB0007", "red-800": "#750004", "red-900": "#420002",
  "neutral-50": "#F5F5F5", "neutral-100": "#DBDBDB", "neutral-200": "#C2C2C2",
  "neutral-300": "#A8A8A8", "neutral-400": "#8F8F8F", "neutral-500": "#757575",
  "neutral-600": "#5C5C5C", "neutral-700": "#424242", "neutral-800": "#292929", "neutral-900": "#0F0F0F",
  "green-100": "#EFFAF3", "green-200": "#C8EED6", "green-300": "#A1E2B8",
  "green-400": "#7AD69A", "green-500": "#53CA7D", "green-600": "#37B362",
  "green-700": "#2B8C4D", "green-800": "#1F6437", "green-900": "#133E22",
  "lime-100": "#F3F6E4", "lime-200": "#E2EABF", "lime-300": "#D0DD97",
  "lime-400": "#BFD071", "lime-500": "#AEC34B", "lime-600": "#90A536",
  "lime-700": "#6F7F2A", "lime-800": "#4D581D", "lime-900": "#2C3210",
  "dark-blue-100": "#E8F0FC", "dark-blue-200": "#CDDEF9", "dark-blue-300": "#A0C0F3",
  "dark-blue-400": "#72A2EE", "dark-blue-500": "#4584E8", "dark-blue-600": "#1B67DF",
  "dark-blue-700": "#1652B1", "dark-blue-800": "#103C82", "dark-blue-900": "#0B2856", "dark-blue-950": "#051329",
  "blue-100": "#E0F3FF", "blue-200": "#ADE0FF", "blue-300": "#7ACCFF",
  "blue-400": "#47B8FF", "blue-500": "#14A5FF", "blue-600": "#008AE0",
  "blue-700": "#006BAE", "blue-800": "#004B7A", "blue-900": "#002C47",
  "fuschia-100": "#FDD9E9", "fuschia-200": "#F9A9CE", "fuschia-300": "#F679B3",
  "fuschia-400": "#F34998", "fuschia-500": "#F0197D", "fuschia-700": "#9A0A4D",
  "fuschia-800": "#690735", "fuschia-900": "#39041D",
  "purple-100": "#F9E6FF", "purple-200": "#ECB4FE", "purple-300": "#E082FD",
  "purple-400": "#D34FFC", "purple-500": "#C71DFB", "purple-600": "#AD04E2",
  "purple-700": "#8703B0", "purple-800": "#5F027C", "purple-900": "#3A014B",
  "orange-100": "#FFE0CC", "orange-200": "#FEC099", "orange-300": "#FEA167",
  "orange-400": "#FE8234", "orange-500": "#FE6301", "orange-600": "#CB4F01",
  "orange-700": "#983B01", "orange-800": "#662800", "orange-900": "#331400",
};

const SPACING  = { 4:4, 8:8, 12:12, 16:16, 24:24, 32:32, 40:40, 48:48, 56:56, 64:64, 80:80, 96:96 };
const RADIUS   = { none:0, xs:4, sm:8, md:16, lg:24, xl:32, full:9999 };
const TYPO     = {
  fontFamily: "Speedee",
  scale: {
    "headline-xl":   { size: 32, weight: 700, lh: 1.25  },
    "headline-01":   { size: 28, weight: 700, lh: 1.25  },
    "headline-02":   { size: 24, weight: 700, lh: 1.333 },
    "heading-s":     { size: 18, weight: 700, lh: 1.333 },
    "body-large-01": { size: 14, weight: 400, lh: 1.143 },
    "body-large-02": { size: 14, weight: 700, lh: 1.143 },
    "body-small-01": { size: 12, weight: 400, lh: 1.333 },
    "body-small-02": { size: 12, weight: 700, lh: 1.333 },
  }
};
const GRADIENTS = {
  "loyalty-ab": "linear-gradient(270deg, rgba(145,0,99,1) 0%, rgba(153,0,89,1) 4%, rgba(182,0,53,1) 17%, rgba(202,0,28,1) 30%, rgba(215,0,12,1) 42%, rgba(219,0,7,1) 51%, rgba(232,114,10,1) 100%)",
  "loyalty-ba": "linear-gradient(270deg, rgba(232,114,10,1) 0%, rgba(219,0,7,1) 51%, rgba(215,0,12,1) 62%, rgba(202,0,28,1) 73%, rgba(182,0,53,1) 83%, rgba(153,0,89,1) 92%, rgba(145,0,99,1) 100%)",
};
const SHADOWS  = { "bordered-down": "0px 8px 16px 0px rgba(41, 41, 41, 0.16)" };

// ─── Generators ──────────────────────────────────────────────────────────────

const toCamel  = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const toPascal = s => { const c = toCamel(s); return c[0].toUpperCase() + c.slice(1); };

function generateSwift(colors, date) {
  let o = `// DesignTokens.swift\n// Archway Design System — Auto-generado desde Figma\n// ${date} — NO editar manualmente\n\nimport UIKit\n\npublic enum DesignTokens {\n\n    public enum Color {\n`;
  for (const [k, v] of Object.entries(colors))
    o += `        public static let ${toCamel(k)} = UIColor(hex: "${v}") // ${k}\n`;
  o += `    }\n\n    public enum Typography {\n        public static let fontFamily = "${TYPO.fontFamily}"\n`;
  for (const [n, s] of Object.entries(TYPO.scale))
    o += `        public static let ${toCamel(n)}Size: CGFloat = ${s.size}\n`;
  o += `    }\n\n    public enum Spacing {\n`;
  for (const [k, v] of Object.entries(SPACING))
    o += `        public static let spacing${k}: CGFloat = ${v}\n`;
  o += `    }\n\n    public enum Radius {\n`;
  for (const [k, v] of Object.entries(RADIUS))
    o += `        public static let ${k}: CGFloat = ${v}\n`;
  o += `    }\n\n    public enum Elevation {\n        public static func applyBorderedDown(to view: UIView) {\n            view.layer.shadowColor = UIColor(red:0.161,green:0.161,blue:0.161,alpha:0.16).cgColor\n            view.layer.shadowOffset = CGSize(width:0,height:8)\n            view.layer.shadowRadius = 8; view.layer.shadowOpacity = 1\n        }\n    }\n}\n\nextension UIColor {\n    convenience init(hex: String) {\n        var h = hex.trimmingCharacters(in:.whitespacesAndNewlines).uppercased()\n        if h.hasPrefix("#") { h.removeFirst() }\n        var rgb: UInt64 = 0; Scanner(string:h).scanHexInt64(&rgb)\n        self.init(red:CGFloat((rgb&0xFF0000)>>16)/255,green:CGFloat((rgb&0x00FF00)>>8)/255,blue:CGFloat(rgb&0xFF)/255,alpha:1)\n    }\n}\n`;
  return o;
}

function generateKotlin(colors, date) {
  let o = `// DesignTokens.kt\n// Archway Design System — Auto-generado desde Figma\n// ${date} — NO editar manualmente\n\npackage com.archway.designsystem.tokens\n\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.dp\nimport androidx.compose.ui.unit.sp\n\nobject DesignTokens {\n\n    object Color {\n`;
  for (const [k, v] of Object.entries(colors))
    o += `        val ${toPascal(k)} = Color(0xFF${v.replace("#","")}) // ${k}\n`;
  o += `    }\n\n    object Typography {\n        const val FontFamily = "${TYPO.fontFamily}"\n`;
  for (const [n, s] of Object.entries(TYPO.scale))
    o += `        val ${toPascal(n)} = ${s.size}.sp\n`;
  o += `    }\n\n    object Spacing {\n`;
  for (const [k, v] of Object.entries(SPACING))
    o += `        val Spacing${k} = ${v}.dp\n`;
  o += `    }\n\n    object Radius {\n`;
  for (const [k, v] of Object.entries(RADIUS))
    o += `        val ${toPascal(k)} = ${v}.dp\n`;
  o += `    }\n\n    object Elevation {\n        val BorderedDown = 8.dp\n    }\n}\n`;
  return o;
}

function generateXml(colors, date) {
  let o = `<?xml version="1.0" encoding="utf-8"?>\n<!-- Auto-generado desde Figma — ${date} — NO editar manualmente -->\n<resources>\n\n    <!-- Colors -->\n`;
  for (const [k, v] of Object.entries(colors))
    o += `    <color name="ds_${k.replace(/-/g,"_")}">${v}</color>\n`;
  o += `\n    <!-- Spacing -->\n`;
  for (const [k, v] of Object.entries(SPACING))
    o += `    <dimen name="ds_spacing_${k}">${v}dp</dimen>\n`;
  o += `\n    <!-- Border Radius -->\n`;
  for (const [k, v] of Object.entries(RADIUS))
    if (v < 9999) o += `    <dimen name="ds_radius_${k}">${v}dp</dimen>\n`;
  o += `\n</resources>\n`;
  return o;
}

function generateCSS(colors, date) {
  let o = `/* tokens.css — Archway Design System\n   Auto-generado desde Figma — ${date} — NO editar manualmente */\n\n:root {\n\n  /* Colors */\n`;
  for (const [k, v] of Object.entries(colors))
    o += `  --color-${k}: ${v};\n`;
  o += `\n  /* Gradients */\n`;
  for (const [k, v] of Object.entries(GRADIENTS))
    o += `  --gradient-${k}: ${v};\n`;
  o += `\n  /* Typography */\n  --font-family-base: '${TYPO.fontFamily}', sans-serif;\n`;
  for (const [n, s] of Object.entries(TYPO.scale)) {
    o += `  --font-size-${n}: ${s.size}px;\n`;
    o += `  --font-weight-${n}: ${s.weight};\n`;
  }
  o += `\n  /* Spacing */\n`;
  for (const [k, v] of Object.entries(SPACING))
    o += `  --spacing-${k}: ${v}px;\n`;
  o += `\n  /* Border Radius */\n`;
  for (const [k, v] of Object.entries(RADIUS))
    o += `  --radius-${k}: ${v === 9999 ? "9999px" : v + "px"};\n`;
  o += `\n  /* Elevation */\n`;
  for (const [k, v] of Object.entries(SHADOWS))
    o += `  --shadow-${k}: ${v};\n`;
  o += `\n  /* Semantic Aliases */\n`;
  o += `  --color-primary:        var(--color-gold-500);\n`;
  o += `  --color-secondary:      var(--color-red-600);\n`;
  o += `  --color-text-primary:   var(--color-neutral-800);\n`;
  o += `  --color-text-secondary: var(--color-neutral-500);\n`;
  o += `  --color-background:     var(--color-white);\n`;
  o += `  --color-surface:        var(--color-neutral-50);\n`;
  o += `  --color-border:         var(--color-neutral-100);\n`;
  o += `  --color-success:        var(--color-green-800);\n`;
  o += `  --color-warning:        var(--color-orange-400);\n`;
  o += `  --color-error:          var(--color-red-600);\n`;
  o += `  --color-info:           var(--color-blue-700);\n`;
  o += `}\n`;
  return o;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const figmaData = await fetchFigmaFile();
  const date = new Date().toISOString().split("T")[0];

  // Extract live colors from Figma node tree
  const liveColors = extractColorsFromNodes(figmaData.document);
  const liveCount  = Object.keys(liveColors).length;
  console.log(`🔍 ${liveCount} colores extraídos del árbol de Figma`);

  // Merge live with base palette (live colors override base)
  const colors = liveCount > 5
    ? { ...BASE_COLORS, ...liveColors }
    : BASE_COLORS;

  console.log(`🎨 ${Object.keys(colors).length} colores totales`);

  fs.mkdirSync("tokens/ios",     { recursive: true });
  fs.mkdirSync("tokens/android", { recursive: true });
  fs.mkdirSync("tokens/web",     { recursive: true });

  fs.writeFileSync("tokens/ios/DesignTokens.swift",  generateSwift(colors, date));
  console.log("✅ tokens/ios/DesignTokens.swift");

  fs.writeFileSync("tokens/android/DesignTokens.kt", generateKotlin(colors, date));
  console.log("✅ tokens/android/DesignTokens.kt");

  fs.writeFileSync("tokens/android/tokens.xml",      generateXml(colors, date));
  console.log("✅ tokens/android/tokens.xml");

  fs.writeFileSync("tokens/web/tokens.css",          generateCSS(colors, date));
  console.log("✅ tokens/web/tokens.css");

  console.log(`\n🎉 Sincronización completa — ${date}`);
}

main().catch(err => { console.error("❌", err); process.exit(1); });
