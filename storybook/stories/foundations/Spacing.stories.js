// stories/foundations/Spacing.stories.js
export default {
  title: 'Foundations/Spacing',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Spacing — Sistema de Espaciado

Sistema basado en una **grilla de 8px** como unidad base. Todos los márgenes, paddings y separaciones se definen en múltiplos de 8. En casos específicos (íconos pequeños, micro-ajustes) se pueden usar subdivisiones de 4px como excepción.

## Por qué 8px
Muchas de las resoluciones más comunes son divisibles por 8, lo que facilita la adaptación a distintos dispositivos sin perder coherencia.

## Vertical Rhythm
Margen vertical estándar de **16px** entre módulos principales. Esto garantiza un flujo vertical consistente en todas las pantallas.

| Token | Valor | Uso |
|-------|-------|-----|
| spacing-0 | 0px | Grandes promociones |
| spacing-4 | 4px | Espacio entre ícono y texto, o label e input |
| spacing-8 | 8px | Espacio entre título y párrafo (ritmo interno) |
| spacing-16 | 16px | **Margen sagrado lateral** y gutters de la grilla |
| spacing-24 | 24px | Separación entre grupos de contenido o secciones |
| spacing-32 | 32px | División temática: entre un banner y el inicio de una lista |
| spacing-40 | 40px | Entre el Header y bloques de marketing |
| spacing-48 | 48px | Separa zona de lectura de zona de decisión final |
| spacing-56 | 56px | Altura funcional |
| spacing-64 | 64px | Momentos de baja densidad y alto impacto visual |

## SwiftUI
\`\`\`swift
enum DSSpacing {
    static let s0:  CGFloat = 0
    static let s4:  CGFloat = 4
    static let s8:  CGFloat = 8
    static let s16: CGFloat = 16
    static let s24: CGFloat = 24
    static let s32: CGFloat = 32
    static let s40: CGFloat = 40
    static let s48: CGFloat = 48
    static let s56: CGFloat = 56
    static let s64: CGFloat = 64
}
\`\`\`

## Jetpack Compose
\`\`\`kotlin
object DSSpacing {
    val s0  = 0.dp;  val s4  = 4.dp;  val s8  = 8.dp
    val s16 = 16.dp; val s24 = 24.dp; val s32 = 32.dp
    val s40 = 40.dp; val s48 = 48.dp; val s56 = 56.dp; val s64 = 64.dp
}
\`\`\`

## CSS
\`\`\`css
:root {
  --spacing-0: 0px;   --spacing-4: 4px;   --spacing-8: 8px;
  --spacing-16: 16px; --spacing-24: 24px; --spacing-32: 32px;
  --spacing-40: 40px; --spacing-48: 48px; --spacing-56: 56px; --spacing-64: 64px;
}
\`\`\`
        `
      }
    }
  }
};

const TOKENS = [
  { token: 'spacing-0',  px: 0,  usage: 'Grandes promociones' },
  { token: 'spacing-4',  px: 4,  usage: 'Espacio entre ícono y texto, o label e input' },
  { token: 'spacing-8',  px: 8,  usage: 'Espacio entre título y párrafo (ritmo interno)' },
  { token: 'spacing-16', px: 16, usage: 'Margen sagrado lateral y Gutters de la grilla' },
  { token: 'spacing-24', px: 24, usage: 'Separación entre grupos de contenido o secciones' },
  { token: 'spacing-32', px: 32, usage: 'División temática: entre un banner y el inicio de una lista' },
  { token: 'spacing-40', px: 40, usage: 'Entre el Header y bloques de marketing' },
  { token: 'spacing-48', px: 48, usage: 'Separa la zona de lectura de la zona de decisión final' },
  { token: 'spacing-56', px: 56, usage: 'Altura Funcional' },
  { token: 'spacing-64', px: 64, usage: 'Reservado para momentos de baja densidad y alto impacto visual' },
];

export const Scale = {
  name: 'Escala de Spacing',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 4px;">Spacing Scale — Base 8px</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">Esta escala debe usarse tanto para paddings internos como para margins externos entre componentes.</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#F5F5F5;">
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;width:180px;">Token</th>
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;width:80px;">Muestra</th>
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;width:80px;">Valor</th>
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;">Uso</th>
          </tr>
        </thead>
        <tbody>
          ${TOKENS.map((t, i) => `
            <tr style="background:${i%2===0?'#fff':'#FAFAFA'};">
              <td style="padding:12px;border-bottom:1px solid #F5F5F5;">
                <span style="background:#DBDBDB;color:#292929;padding:3px 8px;border-radius:6px;font-family:monospace;font-size:12px;">${t.token}</span>
              </td>
              <td style="padding:12px;border-bottom:1px solid #F5F5F5;">
                <div style="height:${Math.max(t.px,4)}px;width:${Math.max(t.px,4)}px;background:#72A2EE;border-radius:2px;${t.px===0?'border:1px dashed #DBDBDB;':''}"></div>
              </td>
              <td style="padding:12px;border-bottom:1px solid #F5F5F5;font-family:monospace;font-weight:700;color:#292929;">${t.px}px</td>
              <td style="padding:12px;border-bottom:1px solid #F5F5F5;color:#555;">${t.usage}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `
};

export const VerticalRhythm = {
  name: 'Vertical Rhythm',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;max-width:440px;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 4px;">Vertical Rhythm — 16px entre módulos</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">Ejemplo de pantalla con ritmo vertical aplicado</p>
      <div style="border:1px solid #DBDBDB;border-radius:12px;overflow:hidden;">
        <div style="background:#F9F9F9;padding:16px;border-bottom:1px solid #DBDBDB;">
          <div style="font-size:11px;color:#DB0007;font-weight:700;margin-bottom:4px;">HEADER</div>
          <div style="height:48px;background:#DBDBDB;border-radius:8px;"></div>
        </div>
        ${[
          { label:'Módulo A', color:'rgba(255,188,13,0.3)', sp:'spacing-16 (16px)' },
          { label:'Módulo B', color:'rgba(114,162,238,0.3)', sp:'spacing-16 (16px)' },
          { label:'Módulo C', color:'rgba(255,188,13,0.3)', sp:'spacing-32 (32px)' },
        ].map(m => `
          <div style="padding:0 16px;">
            <div style="height:16px;background:repeating-linear-gradient(90deg,rgba(219,0,7,0.1) 0,rgba(219,0,7,0.1) 2px,transparent 2px,transparent 8px);display:flex;align-items:center;">
              <span style="font-size:9px;color:#DB0007;font-family:monospace;">${m.sp}</span>
            </div>
            <div style="background:${m.color};border-radius:8px;padding:12px;margin-bottom:0;">
              <div style="font-size:12px;font-weight:700;color:#292929;">${m.label}</div>
              <div style="height:24px;background:rgba(0,0,0,0.08);border-radius:4px;margin-top:8px;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `
};
