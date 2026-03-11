// stories/foundations/Motion.stories.js
export default {
  title: 'Foundations/Motion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
# Motion — The Arch Spirit

El movimiento en The Archway tiene tres principios:
- **Eficiente (Productive):** Las transiciones funcionales deben ser rápidas para no retrasar la tarea.
- **Orgánico:** Evitamos movimientos lineales. Usamos curvas que imitan la física real (aceleración y desaceleración).
- **Enfocado:** El movimiento dirige el ojo hacia donde está la acción.

## Timing Tokens

| Token | Duración | Uso |
|-------|----------|-----|
| motion-duration-fast | 100ms | Micro-interacciones: hover, checkboxes, toggles, feedback de botones |
| motion-duration-moderate | 250ms | Menús desplegables, acordeones, tooltips |
| motion-duration-slow | 400ms | Transiciones de pantalla completa, diálogos, cards grandes |
| motion-duration-expressive | 600ms | Momentos de marca: splash screens, animaciones de éxito de compra |

## Easing Curves

| Nombre | Curva | Sensación | Uso |
|--------|-------|-----------|-----|
| Standard (Ease-in-out) | cubic-bezier(0.4, 0, 0.2, 1) | Natural, equilibrada | Movimiento A→B dentro de pantalla |
| Entrance (Ease-out) | cubic-bezier(0, 0, 0.2, 1) | Inmediata, atrae atención | Elementos que entran a la pantalla |
| Exit (Ease-in) | cubic-bezier(0.4, 0, 1, 1) | Despacho rápido | Elementos que abandonan la pantalla |

## Patrones principales
1. **Move:** Cambios de posición. Trayecto corto → moderate. Más de mitad de pantalla → slow.
2. **Scale & Depth:** Al presionar una card → scale 0.98, luego expande. Sensación física real.
3. **Golden Path (Shared Element):** Hamburguesa en lista → encabezado de detalle. 400ms, curva Standard.

## ♿ Accesibilidad
Si el usuario tiene activo "Reducir movimiento", las animaciones deben pasar a un simple Fade (opacidad) de **200ms**.

## CSS
\`\`\`css
:root {
  --motion-fast:       100ms;
  --motion-moderate:   250ms;
  --motion-slow:       400ms;
  --motion-expressive: 600ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-entrance: cubic-bezier(0, 0, 0.2, 1);
  --ease-exit:     cubic-bezier(0.4, 0, 1, 1);
}
@media (prefers-reduced-motion: reduce) {
  * { transition-duration: 200ms !important; animation-duration: 200ms !important; }
}
\`\`\`

## SwiftUI
\`\`\`swift
enum DSMotion {
    static let fast       = Animation.easeInOut(duration: 0.10)
    static let moderate   = Animation.easeInOut(duration: 0.25)
    static let slow       = Animation.easeInOut(duration: 0.40)
    static let expressive = Animation.easeInOut(duration: 0.60)
    static let entrance   = Animation.easeOut(duration: 0.25)
    static let exit       = Animation.easeIn(duration: 0.25)
}
\`\`\`

## Jetpack Compose
\`\`\`kotlin
object DSMotion {
    val fast       = tween<Float>(100, easing = FastOutSlowInEasing)
    val moderate   = tween<Float>(250, easing = FastOutSlowInEasing)
    val slow       = tween<Float>(400, easing = FastOutSlowInEasing)
    val expressive = tween<Float>(600, easing = FastOutSlowInEasing)
    val entrance   = tween<Float>(250, easing = FastOutLinearInEasing)
    val exit       = tween<Float>(250, easing = LinearOutSlowInEasing)
}
\`\`\`
        `
      }
    }
  }
};

export const TimingTokens = {
  name: 'Timing Tokens',
  render: () => {
    const tokens = [
      { token: 'motion-duration-fast',       ms: 100, usage: 'Hover, Checkboxes, Toggle, feedback de botones' },
      { token: 'motion-duration-moderate',   ms: 250, usage: 'Menús desplegables, acordeones, tooltips' },
      { token: 'motion-duration-slow',       ms: 400, usage: 'Transiciones de pantalla, diálogos, cards grandes' },
      { token: 'motion-duration-expressive', ms: 600, usage: 'Splash screens, animaciones de éxito de compra' },
    ];
    return `
      <div style="background:#fff;padding:32px;font-family:sans-serif;">
        <style>
          @keyframes slide-right {
            0%   { transform: translateX(0); opacity:1; }
            50%  { transform: translateX(calc(var(--w) - 24px)); opacity:1; }
            100% { transform: translateX(0); opacity:1; }
          }
          .motion-bar { position:relative; height:24px; background:#F5F5F5; border-radius:12px; overflow:hidden; }
          .motion-dot { position:absolute; left:0; top:0; width:24px; height:24px; background:#FFBC0D; border-radius:50%;
            animation: slide-right var(--dur) var(--ease) infinite; }
        </style>
        <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Timing Tokens</h2>
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${tokens.map(t => `
            <div>
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span style="background:#DBDBDB;color:#292929;padding:3px 8px;border-radius:6px;font-family:monospace;font-size:12px;">${t.token}</span>
                <span style="font-family:monospace;font-weight:700;color:#292929;font-size:13px;">${t.ms}ms</span>
              </div>
              <div class="motion-bar" style="--w:100%;--dur:${t.ms*3}ms;--ease:cubic-bezier(0.4,0,0.2,1);">
                <div class="motion-dot"></div>
              </div>
              <div style="font-size:12px;color:#757575;margin-top:4px;">${t.usage}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};

export const EasingCurves = {
  name: 'Curvas de Easing',
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Curvas de Aceleración</h2>
      <div style="display:flex;flex-wrap:wrap;gap:24px;">
        ${[
          { name:'Standard', label:'Ease-in-out', curve:'cubic-bezier(0.4,0,0.2,1)', desc:'Movimiento A→B dentro de pantalla. Natural, equilibrada.', color:'#FFBC0D' },
          { name:'Entrance', label:'Ease-out',    curve:'cubic-bezier(0,0,0.2,1)',   desc:'Elementos que entran. Empiezan rápido, frenan suave.', color:'#72A2EE' },
          { name:'Exit',     label:'Ease-in',     curve:'cubic-bezier(0.4,0,1,1)',   desc:'Elementos que salen. Empiezan lento, aceleran al salir.', color:'#DB0007' },
        ].map(e => `
          <div style="width:200px;">
            <div style="font-size:13px;font-weight:700;color:#292929;margin-bottom:4px;">${e.name} / ${e.label}</div>
            <svg width="200" height="120" viewBox="0 0 200 120" style="display:block;border:1px solid #DBDBDB;border-radius:8px;background:#FAFAFA;margin-bottom:8px;">
              <line x1="20" y1="100" x2="180" y2="100" stroke="#DBDBDB" stroke-width="1"/>
              <line x1="20" y1="100" x2="20" y2="20" stroke="#DBDBDB" stroke-width="1"/>
              <path d="M20,100 C${e.curve.replace('cubic-bezier(','').replace(')','').split(',').map((v,i)=> i%2===0 ? 20+parseFloat(v)*160 : 100-parseFloat(v)*80).join(',')} 180,20" fill="none" stroke="${e.color}" stroke-width="2.5"/>
              <circle cx="20" cy="100" r="4" fill="${e.color}"/>
              <circle cx="180" cy="20" r="4" fill="${e.color}"/>
            </svg>
            <div style="font-family:monospace;font-size:10px;color:#757575;margin-bottom:4px;">${e.curve}</div>
            <div style="font-size:12px;color:#555;">${e.desc}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `
};
