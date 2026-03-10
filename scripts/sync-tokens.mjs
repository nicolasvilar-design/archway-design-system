// scripts/sync-tokens.mjs
// Sincroniza Design Tokens desde Figma y genera archivos para iOS, Android y Web

import fs from "fs";
import path from "path";

const FIGMA_API_KEY = process.env.FIGMA_API_KEY;
const FIGMA_FILE_ID = process.env.FIGMA_FILE_ID || "Us1oNLc2wgmgG3aMuT5dJv";

if (!FIGMA_API_KEY) {
  console.error("❌ FIGMA_API_KEY no está definido");
  process.exit(1);
}

// ─── Fetch Figma Variables ───────────────────────────────────────────────────

async function fetchFigmaVariables() {
  console.log("🎨 Conectando a Figma...");
  const res = await fetch(
    `https://api.figma.com/v1/files/${FIGMA_FILE_ID}/variables/local`,
    { headers: { "X-Figma-Token": FIGMA_API_KEY } }
  );

  if (!res.ok) {
    const err = await res.text();
    console.error("❌ Error al conectar con Figma:", err);
    process.exit(1);
  }

  const data = await res.json();
  console.log("✅ Variables obtenidas de Figma");
  return data.meta;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function rgbaToHex({ r, g, b, a = 1 }) {
  const toHex = (v) => Math.round(v * 255).toString(16).padStart(2, "0");
  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  return a < 1 ? `${hex}${toHex(a)}` : hex;
}

function toCamelCase(str) {
  return str
    .replace(/[\/\-\.]/g, " ")
    .split(" ")
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join("");
}

function toPascalCase(str) {
  return str
    .replace(/[\/\-\.]/g, " ")
    .split(" ")
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join("");
}

function toSnakeCase(str) {
  return str.replace(/[\/\-\.]/g, "_").toLowerCase();
}

function resolveValue(variable, variables, collections) {
  const modeId = Object.keys(variable.valuesByMode)[0];
  const value = variable.valuesByMode[modeId];

  if (value?.type === "VARIABLE_ALIAS") {
    const ref = variables[value.id];
    if (ref) return resolveValue(ref, variables, collections);
  }
  return value;
}

// ─── Generators ─────────────────────────────────────────────────────────────

function generateSwift(tokens) {
  const now = new Date().toISOString().split("T")[0];
  let swift = `// DesignTokens.swift
// Auto-generado desde Figma — NO editar manualmente
// Última sincronización: ${now}

import SwiftUI

public enum DesignTokens {
`;

  // Colors
  const colors = tokens.filter((t) => t.type === "COLOR");
  if (colors.length) {
    swift += `\n    public enum Color {\n`;
    for (const t of colors) {
      const name = toCamelCase(t.name);
      const hex = rgbaToHex(t.value);
      swift += `        /// ${t.name}\n`;
      swift += `        public static let ${name} = SwiftUI.Color(hex: "${hex}")\n`;
    }
    swift += `    }\n`;
  }

  // Spacing
  const spacings = tokens.filter((t) => t.name.toLowerCase().includes("spacing") && t.type === "FLOAT");
  if (spacings.length) {
    swift += `\n    public enum Spacing {\n`;
    for (const t of spacings) {
      const name = toCamelCase(t.name);
      swift += `        public static let ${name}: CGFloat = ${t.value}\n`;
    }
    swift += `    }\n`;
  }

  // Border Radius
  const radii = tokens.filter(
    (t) =>
      (t.name.toLowerCase().includes("radius") || t.name.toLowerCase().includes("corner")) &&
      t.type === "FLOAT"
  );
  if (radii.length) {
    swift += `\n    public enum CornerRadius {\n`;
    for (const t of radii) {
      const name = toCamelCase(t.name);
      swift += `        public static let ${name}: CGFloat = ${t.value}\n`;
    }
    swift += `    }\n`;
  }

  // Typography
  const typography = tokens.filter(
    (t) => t.name.toLowerCase().includes("typography") || t.name.toLowerCase().includes("font")
  );
  if (typography.length) {
    swift += `\n    public enum Typography {\n`;
    for (const t of typography) {
      if (t.type === "FLOAT") {
        const name = toCamelCase(t.name);
        swift += `        public static let ${name}: CGFloat = ${t.value}\n`;
      }
    }
    swift += `    }\n`;
  }

  swift += `}\n\n`;

  // Color extension helper
  swift += `// MARK: - Color Hex Init
extension SwiftUI.Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default: (a, r, g, b) = (255, 0, 0, 0)
        }
        self.init(.sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue: Double(b) / 255,
            opacity: Double(a) / 255)
    }
}
`;

  return swift;
}

function generateAndroidXml(tokens) {
  const now = new Date().toISOString().split("T")[0];
  let xml = `<?xml version="1.0" encoding="utf-8"?>
<!-- Auto-generado desde Figma — NO editar manualmente -->
<!-- Última sincronización: ${now} -->
<resources>
`;

  const colors = tokens.filter((t) => t.type === "COLOR");
  if (colors.length) {
    xml += `\n    <!-- Colors -->\n`;
    for (const t of colors) {
      const name = `ds_${toSnakeCase(t.name)}`;
      const hex = rgbaToHex(t.value);
      xml += `    <color name="${name}">${hex}</color>\n`;
    }
  }

  const spacings = tokens.filter((t) => t.name.toLowerCase().includes("spacing") && t.type === "FLOAT");
  if (spacings.length) {
    xml += `\n    <!-- Spacing -->\n`;
    for (const t of spacings) {
      const name = `ds_${toSnakeCase(t.name)}`;
      xml += `    <dimen name="${name}">${t.value}dp</dimen>\n`;
    }
  }

  const radii = tokens.filter(
    (t) =>
      (t.name.toLowerCase().includes("radius") || t.name.toLowerCase().includes("corner")) &&
      t.type === "FLOAT"
  );
  if (radii.length) {
    xml += `\n    <!-- Corner Radius -->\n`;
    for (const t of radii) {
      const name = `ds_${toSnakeCase(t.name)}`;
      xml += `    <dimen name="${name}">${t.value}dp</dimen>\n`;
    }
  }

  xml += `\n</resources>\n`;
  return xml;
}

function generateKotlin(tokens) {
  const now = new Date().toISOString().split("T")[0];
  let kt = `// DesignTokens.kt
// Auto-generado desde Figma — NO editar manualmente
// Última sincronización: ${now}

package com.archway.designsystem.tokens

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object DesignTokens {
`;

  const colors = tokens.filter((t) => t.type === "COLOR");
  if (colors.length) {
    kt += `\n    object Color {\n`;
    for (const t of colors) {
      const name = toPascalCase(t.name);
      const { r, g, b, a = 1 } = t.value;
      const toHex = (v) => Math.round(v * 255).toString(16).padStart(2, "0");
      const hex = `FF${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
      kt += `        /** ${t.name} */\n`;
      kt += `        val ${name} = Color(0x${hex})\n`;
    }
    kt += `    }\n`;
  }

  const spacings = tokens.filter((t) => t.name.toLowerCase().includes("spacing") && t.type === "FLOAT");
  if (spacings.length) {
    kt += `\n    object Spacing {\n`;
    for (const t of spacings) {
      const name = toPascalCase(t.name);
      kt += `        val ${name} = ${t.value}.dp\n`;
    }
    kt += `    }\n`;
  }

  const radii = tokens.filter(
    (t) =>
      (t.name.toLowerCase().includes("radius") || t.name.toLowerCase().includes("corner")) &&
      t.type === "FLOAT"
  );
  if (radii.length) {
    kt += `\n    object CornerRadius {\n`;
    for (const t of radii) {
      const name = toPascalCase(t.name);
      kt += `        val ${name} = ${t.value}.dp\n`;
    }
    kt += `    }\n`;
  }

  kt += `}\n`;
  return kt;
}

function generateCSS(tokens) {
  const now = new Date().toISOString().split("T")[0];
  let css = `/* tokens.css */
/* Auto-generado desde Figma — NO editar manualmente */
/* Última sincronización: ${now} */

:root {
`;

  const colors = tokens.filter((t) => t.type === "COLOR");
  if (colors.length) {
    css += `\n  /* Colors */\n`;
    for (const t of colors) {
      const name = `--ds-${toSnakeCase(t.name).replace(/_/g, "-")}`;
      const hex = rgbaToHex(t.value);
      css += `  ${name}: ${hex};\n`;
    }
  }

  const spacings = tokens.filter((t) => t.name.toLowerCase().includes("spacing") && t.type === "FLOAT");
  if (spacings.length) {
    css += `\n  /* Spacing */\n`;
    for (const t of spacings) {
      const name = `--ds-${toSnakeCase(t.name).replace(/_/g, "-")}`;
      css += `  ${name}: ${t.value}px;\n`;
    }
  }

  const radii = tokens.filter(
    (t) =>
      (t.name.toLowerCase().includes("radius") || t.name.toLowerCase().includes("corner")) &&
      t.type === "FLOAT"
  );
  if (radii.length) {
    css += `\n  /* Border Radius */\n`;
    for (const t of radii) {
      const name = `--ds-${toSnakeCase(t.name).replace(/_/g, "-")}`;
      css += `  ${name}: ${t.value}px;\n`;
    }
  }

  css += `}\n`;
  return css;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const meta = await fetchFigmaVariables();
  const { variables, variableCollections } = meta;

  // Flatten and resolve all variables
  const tokens = Object.values(variables).map((v) => ({
    name: v.name,
    type: v.resolvedType,
    value: resolveValue(v, variables, variableCollections),
  })).filter((t) => t.value !== null && t.value !== undefined && typeof t.value !== "object" || t.type === "COLOR");

  console.log(`📦 ${tokens.length} tokens encontrados`);

  // Ensure output dirs exist
  fs.mkdirSync("tokens/ios", { recursive: true });
  fs.mkdirSync("tokens/android", { recursive: true });
  fs.mkdirSync("tokens/web", { recursive: true });

  // Generate files
  fs.writeFileSync("tokens/ios/DesignTokens.swift", generateSwift(tokens));
  console.log("✅ tokens/ios/DesignTokens.swift");

  fs.writeFileSync("tokens/android/tokens.xml", generateAndroidXml(tokens));
  console.log("✅ tokens/android/tokens.xml");

  fs.writeFileSync("tokens/android/DesignTokens.kt", generateKotlin(tokens));
  console.log("✅ tokens/android/DesignTokens.kt");

  fs.writeFileSync("tokens/web/tokens.css", generateCSS(tokens));
  console.log("✅ tokens/web/tokens.css");

  console.log("\n🎉 Sincronización completa!");
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
