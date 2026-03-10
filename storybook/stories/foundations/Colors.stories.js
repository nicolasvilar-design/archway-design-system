// stories/foundations/Colors.stories.js
// Archway Design System — Color Palette
// Auto-generado desde Figma: [Archway] Foundations Library

export default {
  title: "Foundations/Colors",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
# Color System

Paleta de colores del Archway Design System, extraída directamente desde Figma.
Todos los colores están disponibles como CSS custom properties en \`tokens/web/tokens.css\`.

**Fuente de verdad:** Figma → [Archway] Foundations Library → Colors
        `,
      },
    },
  },
};

const PALETTE = {
  "Brand Primary": [
    { name: "McDonald's Gold",  token: "--color-gold-brand",    hex: "#FFBC0D" },
    { name: "McDonald's Red",   token: "--color-red-brand",     hex: "#DB0007" },
    { name: "McDonald's Black", token: "--color-black-brand",   hex: "#292929" },
    { name: "White",            token: "--color-white",         hex: "#FFFFFF" },
  ],
  "Gold Scale": [
    { name: "Gold 50",  token: "--color-gold-50",  hex: "#FFF8E7" },
    { name: "Gold 100", token: "--color-gold-100", hex: "#FFF5DB" },
    { name: "Gold 200", token: "--color-gold-200", hex: "#FFE7A8" },
    { name: "Gold 300", token: "--color-gold-300", hex: "#FFD976" },
    { name: "Gold 400", token: "--color-gold-400", hex: "#FFCB43" },
    { name: "Gold 500", token: "--color-gold-500", hex: "#FFBC0D", brand: true },
    { name: "Gold 600", token: "--color-gold-600", hex: "#DB9E00" },
    { name: "Gold 700", token: "--color-gold-700", hex: "#A87A00" },
    { name: "Gold 800", token: "--color-gold-800", hex: "#755500" },
    { name: "Gold 900", token: "--color-gold-900", hex: "#423000" },
  ],
  "Red Scale": [
    { name: "Red 50",  token: "--color-red-50",  hex: "#FFF0F0" },
    { name: "Red 100", token: "--color-red-100", hex: "#FFDBDC" },
    { name: "Red 200", token: "--color-red-200", hex: "#FFA9AB" },
    { name: "Red 300", token: "--color-red-300", hex: "#FF757A" },
    { name: "Red 400", token: "--color-red-400", hex: "#FF4248" },
    { name: "Red 500", token: "--color-red-500", hex: "#FF1017" },
    { name: "Red 600", token: "--color-red-600", hex: "#DB0007", brand: true },
    { name: "Red 800", token: "--color-red-800", hex: "#750004" },
    { name: "Red 900", token: "--color-red-900", hex: "#420002" },
  ],
  "Neutral Scale": [
    { name: "Neutral 50",  token: "--color-neutral-50",  hex: "#F5F5F5" },
    { name: "Neutral 100", token: "--color-neutral-100", hex: "#DBDBDB" },
    { name: "Neutral 200", token: "--color-neutral-200", hex: "#C2C2C2" },
    { name: "Neutral 300", token: "--color-neutral-300", hex: "#A8A8A8" },
    { name: "Neutral 400", token: "--color-neutral-400", hex: "#8F8F8F" },
    { name: "Neutral 500", token: "--color-neutral-500", hex: "#757575" },
    { name: "Neutral 600", token: "--color-neutral-600", hex: "#5C5C5C" },
    { name: "Neutral 700", token: "--color-neutral-700", hex: "#424242" },
    { name: "Neutral 800", token: "--color-neutral-800", hex: "#292929", brand: true },
    { name: "Neutral 900", token: "--color-neutral-900", hex: "#0F0F0F" },
  ],
  "Green": [
    { name: "Green 100", token: "--color-green-100", hex: "#EFFAF3" },
    { name: "Green 200", token: "--color-green-200", hex: "#C8EED6" },
    { name: "Green 300", token: "--color-green-300", hex: "#A1E2B8" },
    { name: "Green 400", token: "--color-green-400", hex: "#7AD69A" },
    { name: "Green 500", token: "--color-green-500", hex: "#53CA7D" },
    { name: "Green 600", token: "--color-green-600", hex: "#37B362" },
    { name: "Green 700", token: "--color-green-700", hex: "#2B8C4D" },
    { name: "Green 800", token: "--color-green-800", hex: "#1F6437", brand: true },
    { name: "Green 900", token: "--color-green-900", hex: "#133E22" },
  ],
  "Blue": [
    { name: "Blue 100", token: "--color-blue-100", hex: "#E0F3FF" },
    { name: "Blue 200", token: "--color-blue-200", hex: "#ADE0FF" },
    { name: "Blue 300", token: "--color-blue-300", hex: "#7ACCFF" },
    { name: "Blue 400", token: "--color-blue-400", hex: "#47B8FF" },
    { name: "Blue 500", token: "--color-blue-500", hex: "#14A5FF" },
    { name: "Blue 600", token: "--color-blue-600", hex: "#008AE0" },
    { name: "Blue 700", token: "--color-blue-700", hex: "#006BAE", brand: true },
    { name: "Blue 800", token: "--color-blue-800", hex: "#004B7A" },
    { name: "Blue 900", token: "--color-blue-900", hex: "#002C47" },
  ],
  "Orange": [
    { name: "Orange 100", token: "--color-orange-100", hex: "#FFE0CC" },
    { name: "Orange 200", token: "--color-orange-200", hex: "#FEC099" },
    { name: "Orange 300", token: "--color-orange-300", hex: "#FEA167" },
    { name: "Orange 400", token: "--color-orange-400", hex: "#FE8234", brand: true },
    { name: "Orange 500", token: "--color-orange-500", hex: "#FE6301" },
    { name: "Orange 600", token: "--color-orange-600", hex: "#CB4F01" },
    { name: "Orange 700", token: "--color-orange-700", hex: "#983B01" },
    { name: "Orange 800", token: "--color-orange-800", hex: "#662800" },
    { name: "Orange 900", token: "--color-orange-900", hex: "#331400" },
  ],
  "Purple & Fuschia": [
    { name: "Purple 800", token: "--color-purple-800", hex: "#5F027C", brand: true },
    { name: "Purple 500", token: "--color-purple-500", hex: "#C71DFB" },
    { name: "Purple 200", token: "--color-purple-200", hex: "#ECB4FE" },
    { name: "Fuschia 700", token: "--color-fuschia-700", hex: "#9A0A4D", brand: true },
    { name: "Fuschia 500", token: "--color-fuschia-500", hex: "#F0197D" },
    { name: "Fuschia 200", token: "--color-fuschia-200", hex: "#F9A9CE" },
  ],
};

function isLight(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return (r*299 + g*587 + b*114) / 1000 > 128;
}

function colorGrid(swatches) {
  return `
    <div style="display:flex;flex-wrap:wrap;gap:12px;">
      ${swatches.map(s => `
        <div style="width:120px;">
          <div style="
            width:120px;height:64px;
            background:${s.hex};
            border-radius:8px;
            border:1px solid rgba(0,0,0,0.08);
            ${s.brand ? "outline:2px solid #FFBC0D;outline-offset:2px;" : ""}
          "></div>
          <div style="margin-top:6px;font-family:monospace;font-size:11px;color:#292929;font-weight:${s.brand?700:400};">
            ${s.name}
          </div>
          <div style="font-family:monospace;font-size:10px;color:#757575;">${s.hex}</div>
          <div style="font-family:monospace;font-size:9px;color:#A8A8A8;word-break:break-all;">${s.token}</div>
        </div>
      `).join("")}
    </div>
  `;
}

export const AllColors = {
  render: () => {
    const sections = Object.entries(PALETTE).map(([group, swatches]) => `
      <div style="margin-bottom:40px;">
        <h3 style="font-family:sans-serif;font-size:14px;font-weight:700;color:#292929;margin:0 0 16px;text-transform:uppercase;letter-spacing:0.05em;">
          ${group}
        </h3>
        ${colorGrid(swatches)}
      </div>
    `).join("");

    return `
      <div style="padding:32px;background:#fff;font-family:sans-serif;">
        <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 8px;">Color Palette</h1>
        <p style="font-size:14px;color:#757575;margin:0 0 40px;">
          Extraído de Figma — [Archway] Foundations Library.<br>
          Los colores marcados con borde dorado son los valores <strong>brand</strong>.
        </p>
        ${sections}

        <div style="margin-top:40px;">
          <h3 style="font-family:sans-serif;font-size:14px;font-weight:700;color:#292929;margin:0 0 16px;text-transform:uppercase;letter-spacing:0.05em;">Gradients</h3>
          <div style="display:flex;gap:16px;">
            <div>
              <div style="width:200px;height:64px;border-radius:8px;background:linear-gradient(270deg, rgba(145,0,99,1) 0%, rgba(219,0,7,1) 51%, rgba(232,114,10,1) 100%);"></div>
              <div style="margin-top:6px;font-family:monospace;font-size:11px;color:#292929;font-weight:700;">Loyalty AB</div>
              <div style="font-family:monospace;font-size:9px;color:#A8A8A8;">--gradient-loyalty-ab</div>
            </div>
            <div>
              <div style="width:200px;height:64px;border-radius:8px;background:linear-gradient(270deg, rgba(232,114,10,1) 0%, rgba(219,0,7,1) 51%, rgba(145,0,99,1) 100%);"></div>
              <div style="margin-top:6px;font-family:monospace;font-size:11px;color:#292929;font-weight:700;">Loyalty BA</div>
              <div style="font-family:monospace;font-size:9px;color:#A8A8A8;">--gradient-loyalty-ba</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};
