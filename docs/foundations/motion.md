# Motion — The Arch Spirit

> **Fuente de verdad:** [Figma — Motion](https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/-Archway--Foundations--Library?node-id=2067-7356)

## Principios
- **Eficiente:** Transiciones rápidas para no retrasar la tarea.
- **Orgánico:** Curvas que imitan física real (aceleración/desaceleración).
- **Enfocado:** El movimiento dirige el ojo hacia la acción.

## Timing Tokens

| Token | Duración | Uso |
|-------|----------|-----|
| motion-duration-fast | 100ms | Hover, checkboxes, toggles, feedback de botones |
| motion-duration-moderate | 250ms | Menús desplegables, acordeones, tooltips |
| motion-duration-slow | 400ms | Transiciones de pantalla, diálogos, cards grandes |
| motion-duration-expressive | 600ms | Splash screens, animaciones de éxito |

## Easing Curves

| Nombre | Curva | Uso |
|--------|-------|-----|
| Standard | `cubic-bezier(0.4, 0, 0.2, 1)` | Movimiento A→B dentro de pantalla |
| Entrance | `cubic-bezier(0, 0, 0.2, 1)` | Elementos que entran a la pantalla |
| Exit | `cubic-bezier(0.4, 0, 1, 1)` | Elementos que salen de la pantalla |

## Patrones principales
1. **Move:** Trayecto corto → `moderate`. Más de mitad de pantalla → `slow`.
2. **Scale & Depth:** Al presionar card → `scale(0.98)` → expande.
3. **Golden Path:** Lista → detalle. 400ms, curva Standard.

## ♿ Accesibilidad
```css
@media (prefers-reduced-motion: reduce) {
  * { transition-duration: 200ms !important; animation-duration: 200ms !important; }
}
```
