// stories/foundations/Typography.stories.js
// Archway Design System — Typography Scale
// Fuente: Speedee — extraído desde Figma

export default {
  title: "Foundations/Typography",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
# Typography

Sistema tipográfico del Archway Design System.
**Fuente principal:** Speedee

Todos los estilos están disponibles como CSS variables en \`tokens/web/tokens.css\`.
        `,
      },
    },
  },
};

const SCALE = [
  { token: "--font-size-headline-xl", name: "Headline XL", size: "32px", weight: 700,  lh: "1.25",  sample: "Headline Extra Large" },
  { token: "--font-size-headline-01", name: "Headline 01", size: "28px", weight: 700,  lh: "1.25",  sample: "Headline One" },
  { token: "--font-size-headline-02", name: "Headline 02", size: "24px", weight: 700,  lh: "1.333", sample: "Lorem ipsum dolor sit" },
  { token: "--font-size-heading-s",   name: "Heading S",   size: "18px", weight: 700,  lh: "1.333", sample: "Espacios entre párrafos" },
  { token: "--font-size-body-large-01", name: "Body Large Regular", size: "14px", weight: 400, lh: "1.143", sample: "Lorem ipsum dolor sit amet consectetur adipiscing elit" },
  { token: "--font-size-body-large-02", name: "Body Large Bold",    size: "14px", weight: 700, lh: "1.143", sample: "Lorem ipsum dolor sit amet consectetur adipiscing elit" },
  { token: "--font-size-body-small-01", name: "Body Small Regular", size: "12px", weight: 400, lh: "1.333", sample: "Lorem ipsum dolor sit amet consectetur adipiscing elit ut labore" },
  { token: "--font-size-body-small-02", name: "Body Small Bold",    size: "12px", weight: 700, lh: "1.333", sample: "Lorem ipsum dolor sit amet consectetur adipiscing elit ut labore" },
];

export const TypeScale = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 8px;">Typography Scale</h1>
      <p style="font-size:14px;color:#757575;margin:0 0 40px;">
        Fuente principal: <strong>Speedee</strong> — <code>var(--font-family-base)</code>
      </p>

      <div style="display:flex;flex-direction:column;gap:0;">
        ${SCALE.map(s => `
          <div style="display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;padding:20px 0;border-bottom:1px solid #F5F5F5;">
            <div>
              <div style="font-family:monospace;font-size:11px;color:#292929;font-weight:700;">${s.name}</div>
              <div style="font-family:monospace;font-size:10px;color:#757575;margin-top:2px;">${s.size} / w${s.weight}</div>
              <div style="font-family:monospace;font-size:9px;color:#A8A8A8;margin-top:2px;">${s.token}</div>
            </div>
            <div style="
              font-family: 'Speedee', sans-serif;
              font-size: ${s.size};
              font-weight: ${s.weight};
              line-height: ${s.lh};
              color: #292929;
            ">${s.sample}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `,
};

export const FontWeights = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 32px;">Font Weights</h1>
      <div style="display:flex;flex-direction:column;gap:24px;">
        <div>
          <div style="font-family:monospace;font-size:11px;color:#757575;margin-bottom:8px;">Regular — 400</div>
          <div style="font-family:'Speedee',sans-serif;font-size:32px;font-weight:400;color:#292929;">
            Archway Design System
          </div>
        </div>
        <div>
          <div style="font-family:monospace;font-size:11px;color:#757575;margin-bottom:8px;">Bold — 700</div>
          <div style="font-family:'Speedee',sans-serif;font-size:32px;font-weight:700;color:#292929;">
            Archway Design System
          </div>
        </div>
      </div>
    </div>
  `,
};
