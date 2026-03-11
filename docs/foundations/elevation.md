# Elevation & Shadows

> **Fuente de verdad:** [Figma — Elevation](https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/-Archway--Foundations--Library?node-id=2038-25640)

La elevación **comunica interactividad**. Más sombra = más cerca del usuario = más importancia.

## Escala

| Token  | Sombra (Y, Blur, Opacity) | Uso |
|--------|---------------------------|-----|
| elev-0 | Sin sombra | Fondo de la app, inputs inactivos |
| elev-1 | 0, 2, 4, 10% | Cards en lista sin foco principal |
| elev-2 | 0, 4, 12, 15% | Botones flotantes (FAB), cards seleccionadas |
| elev-3 | 0, 8, 24, 20% | Modales, menús desplegables, bottom sheets |
| elev-4 | 0, 16, 40, 25% | Mensajes críticos, diálogos de sistema |

## Fórmula matemática
**Sombra = (0, 2ⁿ⁺¹, 3 × 2ⁿ⁺¹, 0)** — donde *n* es el nivel de elevación.

## CSS
```css
:root {
  --elev-0: none;
  --elev-1: 0px 2px 4px 0px rgba(41,41,41,0.10);
  --elev-2: 0px 4px 12px 0px rgba(41,41,41,0.15);
  --elev-3: 0px 8px 24px 0px rgba(41,41,41,0.20);
  --elev-4: 0px 16px 40px 0px rgba(41,41,41,0.25);
}
```
