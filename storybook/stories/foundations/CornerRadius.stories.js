// stories/foundations/CornerRadius.stories.js
export default {
  title: 'Foundations/Corner Radius',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Corner Radius

La forma de nuestros componentes no es solo estética; **comunica jerarquía y relación entre elementos**. Aplicamos un sistema de radios basado en la escala de 4 para garantizar nitidez visual en pantallas de alta densidad.

| Token | Valor | Uso |
|-------|-------|-----|
| Radius-XS | 4px | Micro-componentes: Badges, etiquetas de "Nuevo", indicadores de cantidad |
| Radius-S | 8px | Elementos anidados: Botones principales, inputs, componentes dentro de un contenedor |
| Radius-M | 12px | El estándar (Default): Cards de producto, message cards, snackbars, banners |
| Radius-L | 16px | Grandes contenedores (Vessels): Bottom sheets, diálogos, modales |

## SwiftUI
\`\`\`swift
enum DSRadius {
    static let xs: CGFloat = 4
    static let s:  CGFloat = 8
    static let m:  CGFloat = 12
    static let l:  CGFloat = 16
}
\`\`\`

## Jetpack Compose
\`\`\`kotlin
object DSRadius {
    val xs = 4.dp; val s = 8.dp; val m = 12.dp; val l = 16.dp
}
\`\`\`

## CSS
\`\`\`css
:root {
  --radius-xs: 4px;
  --radius-s:  8px;
  --radius-m:  12px;
  --radius-l:  16px;
}
\`\`\`
        `
      }
    }
  }
};

const RADII = [
  { token: 'Radius-XS', px: 4,  usage: 'Micro-componentes: Badges, etiquetas de "Nuevo", indicadores de cantidad y elementos de precisión.' },
  { token: 'Radius-S',  px: 8,  usage: 'Elementos Anidados: Botones principales, inputs de texto y componentes que viven dentro de un contenedor mayor.' },
  { token: 'Radius-M',  px: 12, usage: 'El Estándar (Default): Cards de producto, message cards, snackbars, banners informativos y promocionales.' },
  { token: 'Radius-L',  px: 16, usage: 'Grandes Contenedores (Vessels): Bottom sheets, diálogos de confirmación y modales de pantalla completa.' },
];

export const Scale = {
  name: 'Escala de Radios',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 4px;">Corner Radius Scale</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">Sistema basado en escala de 4 para nitidez en pantallas de alta densidad.</p>
      <div style="display:flex;flex-direction:column;gap:0;">
        <div style="display:grid;grid-template-columns:180px 140px 1fr;background:#F5F5F5;padding:10px 12px;font-weight:700;font-size:13px;color:#292929;border-bottom:2px solid #DBDBDB;">
          <span>Token</span><span>Valor</span><span>Uso</span>
        </div>
        ${RADII.map((r, i) => `
          <div style="display:grid;grid-template-columns:180px 140px 1fr;padding:16px 12px;background:${i%2===0?'#fff':'#FAFAFA'};border-bottom:1px solid #F5F5F5;align-items:center;gap:8px;">
            <span style="background:#DBDBDB;color:#292929;padding:3px 8px;border-radius:6px;font-family:monospace;font-size:12px;display:inline-block;width:fit-content;">${r.token}</span>
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:56px;height:56px;background:rgba(255,188,13,0.4);border:2px solid #FFBC0D;border-radius:${r.px}px;"></div>
              <span style="font-family:monospace;font-weight:700;font-size:14px;color:#292929;">${r.px}px</span>
            </div>
            <span style="font-size:13px;color:#555;line-height:1.4;">${r.usage}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `
};

export const Examples = {
  name: 'Ejemplos en componentes',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Radio aplicado a componentes reales</h2>
      <div style="display:flex;flex-wrap:wrap;gap:24px;">
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">Badge — Radius-XS (4px)</div>
          <span style="background:#FFBC0D;color:#292929;padding:4px 10px;border-radius:4px;font-size:12px;font-weight:700;">Nuevo</span>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">Botón — Radius-S (8px)</div>
          <button style="background:#DB0007;color:#fff;border:none;padding:12px 24px;border-radius:8px;font-size:14px;font-weight:700;cursor:pointer;">Agregar</button>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">Card — Radius-M (12px)</div>
          <div style="width:160px;background:#F9F9F9;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
            <div style="height:80px;background:rgba(255,188,13,0.3);"></div>
            <div style="padding:12px;"><div style="font-size:13px;font-weight:700;color:#292929;">Big Mac</div><div style="font-size:12px;color:#757575;">$ 4.500</div></div>
          </div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">Bottom Sheet — Radius-L (16px)</div>
          <div style="width:220px;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -4px 24px rgba(0,0,0,0.12);padding:16px;">
            <div style="width:32px;height:4px;background:#DBDBDB;border-radius:2px;margin:0 auto 12px;"></div>
            <div style="font-size:13px;font-weight:700;color:#292929;">¿Confirmar pedido?</div>
          </div>
        </div>
      </div>
    </div>
  `
};
