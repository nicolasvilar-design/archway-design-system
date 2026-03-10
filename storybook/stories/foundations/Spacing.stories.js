// stories/foundations/Spacing.stories.js
export default {
  title: "Foundations/Spacing",
  tags: ["autodocs"],
};

const SPACING = [4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 96];

export const SpacingScale = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 8px;">Spacing Scale</h1>
      <p style="font-size:14px;color:#757575;margin:0 0 40px;">Tokens de espaciado disponibles como <code>--spacing-{n}</code></p>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${SPACING.map(v => `
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:80px;font-family:monospace;font-size:11px;color:#757575;">--spacing-${v}</div>
            <div style="width:40px;font-family:monospace;font-size:11px;color:#292929;font-weight:700;">${v}px</div>
            <div style="height:16px;background:#FFBC0D;border-radius:2px;width:${v}px;"></div>
          </div>
        `).join("")}
      </div>
    </div>
  `,
};

export const BorderRadius = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 8px;">Border Radius</h1>
      <p style="font-size:14px;color:#757575;margin:0 0 40px;">Tokens disponibles como <code>--radius-{name}</code></p>
      <div style="display:flex;flex-wrap:wrap;gap:24px;">
        ${[
          { name: "none", value: "0px" },
          { name: "xs",   value: "4px" },
          { name: "sm",   value: "8px" },
          { name: "md",   value: "16px" },
          { name: "lg",   value: "24px" },
          { name: "xl",   value: "32px" },
          { name: "full", value: "9999px" },
        ].map(r => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <div style="width:80px;height:80px;background:#FFBC0D;border-radius:${r.value};"></div>
            <div style="font-family:monospace;font-size:11px;color:#292929;font-weight:700;">--radius-${r.name}</div>
            <div style="font-family:monospace;font-size:10px;color:#757575;">${r.value}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `,
};

export const Elevation = {
  render: () => `
    <div style="padding:32px;background:#F5F5F5;font-family:sans-serif;">
      <h1 style="font-size:24px;font-weight:700;color:#292929;margin:0 0 8px;">Elevation</h1>
      <p style="font-size:14px;color:#757575;margin:0 0 40px;">Sombras extraídas desde Figma — <code>Elevation/Bordered Down</code></p>
      <div style="display:flex;gap:32px;flex-wrap:wrap;">
        <div style="text-align:center;">
          <div style="
            width:160px;height:80px;background:#fff;
            border-radius:8px;
            box-shadow: 0px 8px 16px 0px rgba(41,41,41,0.16);
          "></div>
          <div style="margin-top:12px;font-family:monospace;font-size:11px;color:#292929;font-weight:700;">bordered-down</div>
          <div style="font-family:monospace;font-size:9px;color:#A8A8A8;">--shadow-bordered-down</div>
        </div>
        <div style="text-align:center;">
          <div style="
            width:160px;height:80px;background:#fff;
            border-radius:8px;
          "></div>
          <div style="margin-top:12px;font-family:monospace;font-size:11px;color:#292929;font-weight:700;">none</div>
          <div style="font-family:monospace;font-size:9px;color:#A8A8A8;">sin sombra</div>
        </div>
      </div>
    </div>
  `,
};
