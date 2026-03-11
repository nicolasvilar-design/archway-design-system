// stories/foundations/Elevation.stories.js
export default {
  title: 'Foundations/Elevation & Shadows',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Elevation & Shadows

La elevación en The Archway **comunica interactividad**. Mientras más sombra tiene un objeto, más cerca está del usuario y más "importante" es.

Utilizamos una sombra suave con un tinte neutro cálido para que no se vea gris "sucia".

## La matemática de la sombra
La dispersión de la sombra sigue esta lógica:

**Sombra = (0, 2ⁿ⁺¹, 3 × 2ⁿ⁺¹, 0)** — donde *n* es el nivel de elevación.

| Token | Sombra (Y, Blur, Spread, Opacity) | Uso |
|-------|-----------------------------------|-----|
| elev-0 | 0 | Fondo de la app, inputs inactivos |
| elev-1 | 0, 2, 4, 0 (10%) | Cards en lista que no son el foco principal |
| elev-2 | 0, 4, 12, 0 (15%) | Interactividad: botones flotantes (FAB) o cards seleccionadas |
| elev-3 | 0, 8, 24, 0 (20%) | Superposición: modales, menús desplegables, hojas inferiores |
| elev-4 | 0, 16, 40, 0 (25%) | Mensajes críticos de alerta (diálogos de sistema) |

## SwiftUI
\`\`\`swift
extension View {
    func dsElevation(_ level: Int) -> some View {
        let shadows: [(y: CGFloat, blur: CGFloat, opacity: Double)] = [
            (0, 0, 0), (2, 4, 0.10), (4, 12, 0.15), (8, 24, 0.20), (16, 40, 0.25)
        ]
        let s = shadows[min(level, 4)]
        return self.shadow(color: Color(red: 0.16, green: 0.16, blue: 0.16).opacity(s.opacity),
                           radius: s.blur/2, x: 0, y: s.y)
    }
}
\`\`\`

## Jetpack Compose
\`\`\`kotlin
object DSElevation {
    val level0 = 0.dp;  val level1 = 2.dp
    val level2 = 4.dp;  val level3 = 8.dp; val level4 = 16.dp
}
// Card(elevation = CardDefaults.cardElevation(defaultElevation = DSElevation.level2))
\`\`\`

## CSS
\`\`\`css
:root {
  --elev-0: none;
  --elev-1: 0px 2px 4px 0px rgba(41,41,41,0.10);
  --elev-2: 0px 4px 12px 0px rgba(41,41,41,0.15);
  --elev-3: 0px 8px 24px 0px rgba(41,41,41,0.20);
  --elev-4: 0px 16px 40px 0px rgba(41,41,41,0.25);
}
\`\`\`
        `
      }
    }
  }
};

const LEVELS = [
  { token: 'elev-0', y: 0,  blur: 0,  opacity: 0,    usage: 'Fondo de la app, inputs inactivos.' },
  { token: 'elev-1', y: 2,  blur: 4,  opacity: 0.10, usage: 'Cards en una lista que no son el foco principal.' },
  { token: 'elev-2', y: 4,  blur: 12, opacity: 0.15, usage: 'Interactividad: botones flotantes (FAB) o cards seleccionadas.' },
  { token: 'elev-3', y: 8,  blur: 24, opacity: 0.20, usage: 'Superposición: modales, menús desplegables y hojas inferiores.' },
  { token: 'elev-4', y: 16, blur: 40, opacity: 0.25, usage: 'Mensajes críticos de alerta (diálogos de sistema).' },
];

export const Scale = {
  name: 'Escala de Elevación',
  render: () => `
    <div style="background:#F5F5F5;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 4px;">Elevation Scale</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 32px;">Más sombra = más cerca del usuario = más importancia.</p>
      <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-end;">
        ${LEVELS.map(l => `
          <div style="text-align:center;">
            <div style="width:100px;height:100px;background:#fff;border-radius:12px;
              box-shadow:${l.opacity>0 ? `0px ${l.y}px ${l.blur}px 0px rgba(41,41,41,${l.opacity})` : 'none'};
              ${l.opacity===0?'border:1px solid #DBDBDB;':''}
              display:flex;align-items:center;justify-content:center;margin-bottom:12px;">
              <span style="font-family:monospace;font-weight:700;font-size:11px;color:#292929;">${l.token}</span>
            </div>
            <div style="font-size:11px;color:#757575;font-family:monospace;">${l.opacity>0 ? `0,${l.y},${l.blur},0` : '0'}</div>
            <div style="font-size:10px;color:#9E9E9E;">${l.opacity>0?Math.round(l.opacity*100)+'%':'-'}</div>
          </div>
        `).join('')}
      </div>
      <div style="margin-top:32px;background:#FFF8E7;border-left:4px solid #FFBC0D;padding:12px 16px;border-radius:0 8px 8px 0;font-size:13px;color:#292929;">
        <strong>Fórmula:</strong> Sombra = (0, 2ⁿ⁺¹, 3 × 2ⁿ⁺¹, 0) — donde <em>n</em> es el nivel de elevación.
      </div>
    </div>
  `
};

export const ContextExamples = {
  name: 'Ejemplos en contexto',
  render: () => `
    <div style="background:#F5F5F5;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Elevación en componentes reales</h2>
      <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start;">
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;">elev-1 — Card de lista</div>
          <div style="width:160px;background:#fff;border-radius:12px;box-shadow:0px 2px 4px 0px rgba(41,41,41,0.10);overflow:hidden;">
            <div style="height:80px;background:rgba(255,188,13,0.3);"></div>
            <div style="padding:12px;"><div style="font-size:13px;font-weight:700;">McPollo</div><div style="font-size:12px;color:#757575;">$ 3.800</div></div>
          </div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;">elev-2 — Card seleccionada</div>
          <div style="width:160px;background:#fff;border-radius:12px;box-shadow:0px 4px 12px 0px rgba(41,41,41,0.15);overflow:hidden;border:2px solid #FFBC0D;">
            <div style="height:80px;background:rgba(255,188,13,0.5);"></div>
            <div style="padding:12px;"><div style="font-size:13px;font-weight:700;">Big Mac ✓</div><div style="font-size:12px;color:#757575;">$ 4.500</div></div>
          </div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;">elev-3 — Bottom Sheet</div>
          <div style="width:200px;background:#fff;border-radius:16px 16px 0 0;box-shadow:0px 8px 24px 0px rgba(41,41,41,0.20);padding:20px;">
            <div style="width:32px;height:4px;background:#DBDBDB;border-radius:2px;margin:0 auto 12px;"></div>
            <div style="font-size:13px;font-weight:700;color:#292929;margin-bottom:8px;">¿Confirmar?</div>
            <div style="background:#DB0007;color:#fff;border-radius:8px;padding:10px;text-align:center;font-size:12px;font-weight:700;">Pagar ahora</div>
          </div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;">elev-4 — Diálogo crítico</div>
          <div style="width:200px;background:#fff;border-radius:16px;box-shadow:0px 16px 40px 0px rgba(41,41,41,0.25);padding:20px;">
            <div style="font-size:13px;font-weight:700;color:#DB0007;margin-bottom:8px;">⚠️ Error de pago</div>
            <div style="font-size:12px;color:#555;margin-bottom:12px;">Verificá tu tarjeta e intentá nuevamente.</div>
            <div style="display:flex;gap:8px;">
              <div style="flex:1;border:1px solid #DBDBDB;border-radius:6px;padding:8px;text-align:center;font-size:12px;font-weight:700;">Cancelar</div>
              <div style="flex:1;background:#292929;border-radius:6px;padding:8px;text-align:center;font-size:12px;font-weight:700;color:#fff;">Reintentar</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
};
