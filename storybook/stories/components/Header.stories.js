// stories/components/Header.stories.js
// Archway Design System — Header Component
// Extraído de Figma: node 2038:25735 — Utilities/Header

export default {
  title: "Components/Header",
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Título principal del header (ds::header::title)",
    },
    copy: {
      control: "text",
      description: "Texto descriptivo del header (ds::header::copy)",
    },
    background: {
      control: { type: "text" },
      description: "Color de fondo (hex, ej: #F9F9F9)",
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
# Header

Componente de cabecera del Archway Design System.

**Figma:** [Archway] Foundations Library → Utilities → Header

| Token Figma         | CSS Variable               | Valor               |
|---------------------|----------------------------|---------------------|
| \`ds::header::title\` | \`--font-size-headline-xl\`  | 32px / Bold         |
| \`ds::header::copy\`  | \`--font-size-headline-02\`  | 24px / Regular      |
| Elevation           | \`--shadow-bordered-down\`   | 0px 8px 16px rgba…  |
| Border Radius       | \`--radius-xl\`              | 32px 32px 0px 0px   |
        `,
      },
    },
  },
};

function renderHeader({ title, copy, background }) {
  return `
    <div style="
      font-family: 'Speedee', sans-serif;
      background: ${background || "#F9F9F9"};
      padding: 96px 64px 56px;
      border-radius: 32px 32px 0px 0px;
      box-shadow: 0px 8px 16px 0px rgba(41, 41, 41, 0.16);
      display: flex;
      flex-direction: column;
      gap: 32px;
      max-width: 1440px;
    ">
      <div>
        <div style="
          font-size: 68px;
          font-weight: 700;
          line-height: 1.176;
          color: #292929;
        ">${title}</div>
      </div>
      <div>
        <div style="
          font-size: 24px;
          font-weight: 400;
          line-height: 1.333;
          color: #292929;
          max-width: 800px;
        ">${copy}</div>
      </div>
    </div>
  `;
}

export const Default = {
  args: {
    title: "Lorem ipsum dolor sit",
    copy: "Lorem ipsum dolor sit amet consectetur. Pretium lobortis sagittis sit sit orci blandit. Egestas pharetra pulvinar pulvinar.",
    background: "#F9F9F9",
  },
  render: (args) => renderHeader(args),
};

export const WithGoldBackground = {
  args: {
    title: "Archway Design System",
    copy: "Foundations Library — Colores, Tipografía, Espaciado, y más.",
    background: "#FFBC0D",
  },
  render: (args) => renderHeader(args),
};

export const WithDarkBackground = {
  args: {
    title: "Dark Header",
    copy: "Versión oscura del componente Header.",
    background: "#292929",
  },
  render: (args) => {
    return `
      <div style="
        font-family: 'Speedee', sans-serif;
        background: ${args.background};
        padding: 96px 64px 56px;
        border-radius: 32px 32px 0px 0px;
        box-shadow: 0px 8px 16px 0px rgba(41, 41, 41, 0.16);
        display: flex;
        flex-direction: column;
        gap: 32px;
        max-width: 1440px;
      ">
        <div style="font-size:68px;font-weight:700;line-height:1.176;color:#FFFFFF;">${args.title}</div>
        <div style="font-size:24px;font-weight:400;line-height:1.333;color:#DBDBDB;max-width:800px;">${args.copy}</div>
      </div>
    `;
  },
};
