// stories/foundations/Typography.stories.js
export default {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Tipografía — Fuente Speedee

Sistema tipográfico del Archway Design System. Fuente principal: **Speedee** (McDonald's brand typeface).

## Escala completa

| Token | Tamaño | Line Height | Weight | Uso |
|-------|--------|-------------|--------|-----|
| Display.L | 36px | 44px (1.22) | 700 | Títulos principales, heroes |
| Display.M | 30px | 36px (1.2) | 700 | Display secundario |
| Heading.L | 24px | 32px (1.33) | 700 | Sección headers principales |
| Heading.L2 | 24px | 32px (1.33) | 400 | Subtítulos y descripciones largas |
| Heading.M | 20px | 28px (1.4) | 700 | Subtítulos de sección |
| Heading.S | 18px | 24px (1.33) | 700 | Labels de grupo, mini-títulos |
| Heading.S2 | 18px | 24px (1.33) | 400 | Variante regular de Heading.S |
| Body.M | 16px | 24px (1.5) | 400 | Cuerpo de texto principal |
| Body.M2 | 16px | 24px (1.5) | 700 | Cuerpo de texto enfatizado |
| Body.S | 14px | 20px (1.43) | 400 | Texto secundario |
| Body.S2 | 14px | 20px (1.43) | 700 | Texto secundario enfatizado |
| Body.XS | 12px | 16px (1.33) | 400 | Micro-texto, captions |
| Label.L | 16px | 24px (1.5) | 400 | Labels de formulario |
| Label.M | 14px | 20px (1.43) | 400 | Labels medianas |
| Label.S | 12px | 16px (1.33) | 400 | Labels pequeñas |

## SwiftUI
\`\`\`swift
extension Font {
    static let dsDisplayL  = Font.custom("Speedee", size: 36).weight(.bold)
    static let dsDisplayM  = Font.custom("Speedee", size: 30).weight(.bold)
    static let dsHeadingL  = Font.custom("Speedee", size: 24).weight(.bold)
    static let dsHeadingL2 = Font.custom("Speedee", size: 24).weight(.regular)
    static let dsHeadingM  = Font.custom("Speedee", size: 20).weight(.bold)
    static let dsHeadingS  = Font.custom("Speedee", size: 18).weight(.bold)
    static let dsHeadingS2 = Font.custom("Speedee", size: 18).weight(.regular)
    static let dsBodyM     = Font.custom("Speedee", size: 16).weight(.regular)
    static let dsBodyM2    = Font.custom("Speedee", size: 16).weight(.bold)
    static let dsBodyS     = Font.custom("Speedee", size: 14).weight(.regular)
    static let dsBodyS2    = Font.custom("Speedee", size: 14).weight(.bold)
    static let dsBodyXS    = Font.custom("Speedee", size: 12).weight(.regular)
    static let dsLabelL    = Font.custom("Speedee", size: 16).weight(.regular)
    static let dsLabelM    = Font.custom("Speedee", size: 14).weight(.regular)
    static let dsLabelS    = Font.custom("Speedee", size: 12).weight(.regular)
}
\`\`\`

## Jetpack Compose
\`\`\`kotlin
val SpeedeeFamily = FontFamily(
    Font(R.font.speedee_regular, FontWeight.Normal),
    Font(R.font.speedee_bold,    FontWeight.Bold)
)
val DSTypography = Typography(
    displayLarge  = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Bold,   fontSize=36.sp, lineHeight=44.sp),
    displayMedium = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Bold,   fontSize=30.sp, lineHeight=36.sp),
    headlineLarge = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Bold,   fontSize=24.sp, lineHeight=32.sp),
    bodyLarge     = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Normal, fontSize=16.sp, lineHeight=24.sp),
    bodyMedium    = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Normal, fontSize=14.sp, lineHeight=20.sp),
    labelSmall    = TextStyle(fontFamily=SpeedeeFamily, fontWeight=FontWeight.Normal, fontSize=12.sp, lineHeight=16.sp)
)
\`\`\`

## CSS
\`\`\`css
:root {
  --font-family: 'Speedee', -apple-system, sans-serif;
  --text-display-l:  700 36px/44px var(--font-family);
  --text-display-m:  700 30px/36px var(--font-family);
  --text-heading-l:  700 24px/32px var(--font-family);
  --text-heading-l2: 400 24px/32px var(--font-family);
  --text-heading-m:  700 20px/28px var(--font-family);
  --text-heading-s:  700 18px/24px var(--font-family);
  --text-heading-s2: 400 18px/24px var(--font-family);
  --text-body-m:     400 16px/24px var(--font-family);
  --text-body-m2:    700 16px/24px var(--font-family);
  --text-body-s:     400 14px/20px var(--font-family);
  --text-body-s2:    700 14px/20px var(--font-family);
  --text-body-xs:    400 12px/16px var(--font-family);
  --text-label-l:    400 16px/24px var(--font-family);
  --text-label-m:    400 14px/20px var(--font-family);
  --text-label-s:    400 12px/16px var(--font-family);
}
\`\`\`
        `
      }
    }
  }
};

const SCALE = [
  { token:'Display.L',  size:36, lh:44,  weight:700, category:'Display' },
  { token:'Display.M',  size:30, lh:36,  weight:700, category:'Display' },
  { token:'Heading.L',  size:24, lh:32,  weight:700, category:'Heading' },
  { token:'Heading.L2', size:24, lh:32,  weight:400, category:'Heading' },
  { token:'Heading.M',  size:20, lh:28,  weight:700, category:'Heading' },
  { token:'Heading.S',  size:18, lh:24,  weight:700, category:'Heading' },
  { token:'Heading.S2', size:18, lh:24,  weight:400, category:'Heading' },
  { token:'Body.M',     size:16, lh:24,  weight:400, category:'Body' },
  { token:'Body.M2',    size:16, lh:24,  weight:700, category:'Body' },
  { token:'Body.S',     size:14, lh:20,  weight:400, category:'Body' },
  { token:'Body.S2',    size:14, lh:20,  weight:700, category:'Body' },
  { token:'Body.XS',    size:12, lh:16,  weight:400, category:'Body' },
  { token:'Label.L',    size:16, lh:24,  weight:400, category:'Label' },
  { token:'Label.M',    size:14, lh:20,  weight:400, category:'Label' },
  { token:'Label.S',    size:12, lh:16,  weight:400, category:'Label' },
];

const catColor = { Display:'#FFBC0D', Heading:'#72A2EE', Body:'#9E9E9E', Label:'#DB0007' };

export const Scale = {
  name: 'Escala Tipográfica',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 4px;">Tipografía — Speedee</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">Escala completa con tamaños, line-heights y pesos.</p>
      <div style="display:flex;flex-direction:column;gap:0;">
        <div style="display:grid;grid-template-columns:120px 60px 60px 60px 1fr;background:#F5F5F5;padding:10px 12px;font-weight:700;font-size:13px;color:#292929;border-bottom:2px solid #DBDBDB;">
          <span>Token</span><span>Size</span><span>LH</span><span>Weight</span><span>Muestra</span>
        </div>
        ${SCALE.map((s, i) => `
          <div style="display:grid;grid-template-columns:120px 60px 60px 60px 1fr;padding:12px;background:${i%2===0?'#fff':'#FAFAFA'};border-bottom:1px solid #F5F5F5;align-items:center;gap:4px;">
            <div style="display:flex;align-items:center;gap:6px;">
              <div style="width:8px;height:8px;border-radius:50%;background:${catColor[s.category]};flex-shrink:0;"></div>
              <span style="font-family:monospace;font-size:11px;color:#292929;">${s.token}</span>
            </div>
            <span style="font-family:monospace;font-size:12px;color:#555;">${s.size}px</span>
            <span style="font-family:monospace;font-size:12px;color:#555;">${s.lh}px</span>
            <span style="font-family:monospace;font-size:12px;color:#555;">${s.weight}</span>
            <span style="font-size:${s.size}px;line-height:${s.lh}px;font-weight:${s.weight};color:#292929;font-family:sans-serif;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;">Receta del Futuro</span>
          </div>
        `).join('')}
      </div>
    </div>
  `
};

export const HierarchyExample = {
  name: 'Jerarquía en pantalla',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;max-width:412px;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Jerarquía tipográfica real</h2>
      <div style="border:1px solid #DBDBDB;border-radius:16px;overflow:hidden;">
        <div style="background:#F9F9F9;padding:24px 20px 16px;">
          <div style="font-size:12px;font-weight:400;color:#757575;margin-bottom:4px;">Label.S — Menú</div>
          <div style="font-size:36px;font-weight:700;color:#292929;line-height:44px;margin-bottom:8px;">BigMac® Combo</div>
          <div style="font-size:16px;font-weight:400;color:#555;line-height:24px;margin-bottom:16px;">Incluye BigMac, papas fritas medianas y gaseosa a elección. La combinación perfecta.</div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="font-size:30px;font-weight:700;color:#292929;">$ 6.200</div>
            <div style="background:#DB0007;color:#fff;padding:12px 20px;border-radius:8px;font-size:14px;font-weight:700;">Agregar</div>
          </div>
        </div>
        <div style="padding:16px 20px;border-top:1px solid #F5F5F5;">
          <div style="font-size:20px;font-weight:700;color:#292929;margin-bottom:12px;">Personalizar</div>
          ${['Sin pepinillos', 'Extra salsa', 'Sin cebolla'].map(opt => `
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #F5F5F5;">
              <span style="font-size:16px;font-weight:400;color:#292929;">${opt}</span>
              <span style="font-size:14px;font-weight:400;color:#757575;">Opcional</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `
};
