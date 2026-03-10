// stories/components/Badge.stories.js
// Archway Design System — Badge Component (Arrow variants)
// Extraído de Figma: node 2038:25364 — Component 1 (badge con flecha)

export default {
  title: "Components/Badge",
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Texto del badge",
    },
    direction: {
      control: { type: "select" },
      options: ["left", "right", "up", "down"],
      description: "Dirección de la flecha (variantes Figma: Fd=variant-left/right/up/down)",
    },
    background: {
      control: { type: "text" },
      description: "Color de fondo del badge (hex, ej: #FFBC0D)",
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
# Badge (Arrow)

Componente badge con flecha en cuatro direcciones.

**Figma:** [Archway] Foundations Library → Utilities → Component 1
- \`badge - Fd=variant-left\`
- \`badge - Fd=variant-right\`
- \`badge - Fd=variant-up\`
- \`badge - Fd=variant-down\`

| Propiedad     | Token                    | Valor    |
|---------------|--------------------------|----------|
| Background    | \`--color-gold-brand\`     | #FFBC0D  |
| Text color    | \`--color-black-brand\`    | #292929  |
| Border radius | \`--radius-sm\`            | 8px      |
| Font size     | 13px / SemiBold          |          |
        `,
      },
    },
  },
};

const ARROWS = {
  left:  `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  right: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  up:    `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 10L8 6L12 10" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  down:  `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6L8 10L12 6" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function renderBadge({ label, direction, background }) {
  const arrow = ARROWS[direction] || ARROWS.right;
  const isVertical = direction === "up" || direction === "down";
  const bg = background || "#FFBC0D";

  const badge = `
    <div style="
      display: inline-flex;
      flex-direction: ${isVertical ? "column" : "row"};
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 8px;
      background: ${bg};
      border-radius: 8px;
      font-family: 'Speedee', sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: #292929;
    ">
      ${direction === "left" || direction === "up" ? arrow : ""}
      <span>${label}</span>
      ${direction === "right" || direction === "down" ? arrow : ""}
    </div>
  `;

  return `<div style="padding:32px;background:#fff;display:flex;gap:16px;align-items:center;flex-wrap:wrap;">${badge}</div>`;
}

export const ArrowRight = {
  args: { label: "Elemento", direction: "right", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowLeft = {
  args: { label: "Elemento", direction: "left", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowUp = {
  args: { label: "Elemento", direction: "up", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowDown = {
  args: { label: "Elemento", direction: "down", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const AllVariants = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h3 style="font-size:14px;font-weight:700;color:#292929;margin:0 0 24px;text-transform:uppercase;letter-spacing:0.05em;">
        Todas las variantes — Fd=variant-*
      </h3>
      <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
        ${["left","right","up","down"].map(dir => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            ${renderBadge({ label: "Elemento", direction: dir, background: "#FFBC0D" }).replace(/<div style="padding:32px.*?display:flex;gap:16px;align-items:center;flex-wrap:wrap;">/s, "").replace(/<\/div>$/, "")}
            <span style="font-family:monospace;font-size:10px;color:#757575;">variant-${dir}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `,
};
