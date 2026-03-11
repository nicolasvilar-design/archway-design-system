// stories/foundations/Grid.stories.js
// Archway Design System — Grid Foundation
// Figma: [Archway] Foundations Library → Grid *base* (nodes 2067-7420, 2067-7525, 2067-7533)

export default {
  title: "Foundations/Grid",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
# Grid System — The ARCH Grid

Sistema de grilla del Archway Design System, basado en el Master Frame de **412px**.

---

## Master Frame — Base 412px

Para unificar y ser eficientes, el ancho de **412px** es el estándar de Arcos Dorados por tres razones técnicas:

- **Alineación con Material Design 3:** Google usa 412px como su estándar. Dado que Android tiene la mayor cuota de mercado en Latinoamérica, hablar el mismo idioma que el sistema operativo dominante facilita la implementación.
- **El "Punto Medio" con iOS:** 412px se sitúa casi perfectamente entre el iPhone 17 (402px) y el Pro Max (440px). Es una medida "puente" que no rompe el diseño en ninguno de los dos extremos de Apple.
- **Matemática Limpia:** 412 es múltiplo de 4 (4 x 103), lo que ayuda a que el renderizado de píxeles sea nítido en la mayoría de las pantallas.

| Propiedad           | Valor   | Razón Técnica                                          |
|---------------------|---------|--------------------------------------------------------|
| Ancho (Width)       | 412px   | Estándar de Material Design 3 y punto medio iOS        |
| Alto (Height)       | 912px   | Múltiplo perfecto de 8 (114 x 8)                       |
| Punto de Corte (Fold)| 720px  | Zona segura para contenido crítico sin scroll          |

---

## Anatomía de la Grilla

Con un ancho total de 412px y márgenes de 16px, el contenedor de contenido es de **380px**. Estructura de 4 columnas para mobile:

| Elemento                  | Medida  | Cálculo              |
|---------------------------|---------|----------------------|
| Ancho Total (Canvas)      | 412px   | —                    |
| Márgenes Laterales        | 16px    | 16 + 16 = 32         |
| Contenedor Útil           | 380px   | 412 - 32 = 380       |
| Gutters (entre columnas)  | 16px    | 16 x 3 espacios = 48 |
| Ancho de cada Columna     | 83px    | (380 - 48) / 4 = 83  |

---

## Sistema de Grilla (The ARCH Grid)

Nuestra estructura se basa en **4 columnas fluidas** que priorizan la legibilidad y el área de toque.

- **Columnas:** 4
- **Márgenes Laterales:** 16px (Fijos)
- **Gutters (entre columnas):** 16px
- **Contenedor de Contenido:** 380px
- **Ancho por columna:** \`(412 - 32 - 48) / 4 = 83px\`

---

## Análisis de esta configuración

**1. El reto del número impar (83px)**
Las columnas de 83px no son múltiplos de 8 ni de 4. En el desarrollo moderno (SwiftUI, Jetpack Compose o React Native), las columnas son fluidas. Lo que importa es que los márgenes y gutters (16px) sí sean múltiplos de 8.

**2. Consistencia con Componentes**
Con un contenedor de 380px:
- Una card al 100% de ancho medirá **380px**
- Dos cards en paralelo (2 columnas) medirán **182px** cada una (con gutter de 16px en medio)

**3. Densidad de Información**
Esta medida permite que los listados (como el menú) se vean amplios, mejorando la UX al reducir la carga cognitiva.

---

## 🛠️ Regla del equipo: "The Margin Lock"

> **"El margen exterior de 16px es sagrado e inamovible. Todo el contenido debe alinearse a este margen, excepto los elementos de sangrado completo (Full-bleed) como banners promocionales o galerías de imágenes que necesiten llegar hasta el borde del cristal."**

---

## Fluid Scaling

El grid escala fluidamente entre breakpoints. El Master Frame de 412px es la base, pero el sistema adapta los márgenes y columnas según el dispositivo:

| Breakpoint   | Dispositivo           | Columnas | Margen |
|--------------|-----------------------|----------|--------|
| 412px        | Android estándar / iOS medio | 4   | 16px   |
| 390px        | iPhone 16             | 4        | 16px   |
| 440px        | iPhone Pro Max        | 4        | 16px   |
| 768px+       | Tablet                | 8        | 24px   |

---

## SwiftUI

\`\`\`swift
import SwiftUI

// ARCH Grid constants
enum DSGrid {
    static let columns = 4
    static let margin: CGFloat = 16
    static let gutter: CGFloat = 16
    static let masterWidth: CGFloat = 412
    static let contentWidth: CGFloat = masterWidth - (margin * 2)  // 380px
    static let columnWidth: CGFloat = (contentWidth - (gutter * CGFloat(columns - 1))) / CGFloat(columns)  // 83px

    static func columns(_ count: Int) -> [GridItem] {
        Array(repeating: GridItem(.flexible(), spacing: gutter), count: count)
    }
}

// Uso en una vista
struct ProductGridView: View {
    var body: some View {
        ScrollView {
            LazyVGrid(columns: DSGrid.columns(4), spacing: DSGrid.gutter) {
                ForEach(products) { product in
                    ProductCard(product: product)
                }
            }
            .padding(.horizontal, DSGrid.margin)
        }
    }
}
\`\`\`

---

## UIKit

\`\`\`swift
import UIKit

struct DSGrid {
    static let columns = 4
    static let margin: CGFloat = 16
    static let gutter: CGFloat = 16
    static let masterWidth: CGFloat = 412
    static let contentWidth: CGFloat = masterWidth - (margin * 2)  // 380px
    static let columnWidth: CGFloat = (contentWidth - (gutter * CGFloat(columns - 1))) / CGFloat(columns)  // 83px
}

// Uso con UICollectionViewFlowLayout
let layout = UICollectionViewFlowLayout()
layout.sectionInset = UIEdgeInsets(top: 0, left: DSGrid.margin, bottom: 0, right: DSGrid.margin)
layout.minimumInteritemSpacing = DSGrid.gutter
layout.minimumLineSpacing = DSGrid.gutter

let availableWidth = view.bounds.width - (DSGrid.margin * 2) - (DSGrid.gutter * CGFloat(DSGrid.columns - 1))
let itemWidth = availableWidth / CGFloat(DSGrid.columns)
layout.itemSize = CGSize(width: itemWidth, height: itemWidth)
\`\`\`

---

## Jetpack Compose

\`\`\`kotlin
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

object DSGrid {
    val columns = 4
    val margin = 16.dp
    val gutter = 16.dp
    val masterWidth = 412.dp
    val contentWidth = 380.dp  // masterWidth - (margin * 2)
    val columnWidth = 83.dp    // (contentWidth - gutter * 3) / 4
}

@Composable
fun ProductGrid(products: List<Product>) {
    LazyVerticalGrid(
        columns = GridCells.Fixed(DSGrid.columns),
        contentPadding = PaddingValues(horizontal = DSGrid.margin),
        horizontalArrangement = Arrangement.spacedBy(DSGrid.gutter),
        verticalArrangement = Arrangement.spacedBy(DSGrid.gutter)
    ) {
        items(products) { product ->
            ProductCard(product = product)
        }
    }
}
\`\`\`

---

## HTML + CSS

\`\`\`css
/* ARCH Grid — CSS Custom Properties */
:root {
  --grid-columns: 4;
  --grid-margin: 16px;
  --grid-gutter: 16px;
  --grid-master-width: 412px;
  --grid-content-width: 380px;  /* 412 - 32 */
  --grid-column-width: 83px;    /* (380 - 48) / 4 */
}

/* Contenedor principal */
.ds-container {
  width: 100%;
  max-width: var(--grid-master-width);
  padding-left: var(--grid-margin);
  padding-right: var(--grid-margin);
  margin: 0 auto;
  box-sizing: border-box;
}

/* Grid de 4 columnas */
.ds-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), 1fr);
  gap: var(--grid-gutter);
}

/* Full-bleed (sin márgenes) — para banners y galerías */
.ds-full-bleed {
  width: 100%;
  margin-left: calc(var(--grid-margin) * -1);
  margin-right: calc(var(--grid-margin) * -1);
}
\`\`\`

\`\`\`html
<!-- Uso básico -->
<div class="ds-container">
  <div class="ds-grid">
    <div class="col-span-2">Contenido mitad</div>
    <div class="col-span-2">Contenido mitad</div>
  </div>
</div>

<!-- Full-bleed banner -->
<div class="ds-full-bleed">
  <img src="banner.jpg" alt="Banner promocional" />
</div>
\`\`\`
        `,
      },
    },
  },
};

// ─── Render helpers ───────────────────────────────────────────────────────────
function renderGridVisual() {
  const cols = 4;
  const margin = 16;
  const gutter = 16;
  const totalWidth = 412;
  const contentWidth = totalWidth - margin * 2;
  const colWidth = (contentWidth - gutter * (cols - 1)) / cols;

  const columns = Array.from({ length: cols }, (_, i) => `
    <div style="
      flex: 0 0 ${colWidth}px;
      height: 120px;
      background: rgba(255,188,13,0.3);
      border: 1px dashed #FFBC0D;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: monospace;
      font-size: 11px;
      color: #292929;
    ">Col ${i+1}<br/>${colWidth}px</div>
  `).join(`<div style="flex:0 0 ${gutter}px;height:120px;background:rgba(219,0,7,0.08);border-left:1px dashed #DB0007;border-right:1px dashed #DB0007;display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:9px;color:#DB0007;">${gutter}px</div>`);

  return `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 8px;">The ARCH Grid — 412px Master Frame</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">4 columnas · 16px márgenes · 16px gutters · 83px por columna</p>

      <!-- Grid visual -->
      <div style="width:${totalWidth}px;background:#F5F5F5;border-radius:8px;overflow:hidden;margin-bottom:32px;">
        <!-- Fold line -->
        <div style="position:relative;">
          <div style="
            display:flex;
            padding:0 ${margin}px;
            gap:0;
            padding-top:16px;
            padding-bottom:16px;
          ">
            ${columns}
          </div>
          <!-- Margins indicator -->
          <div style="display:flex;justify-content:space-between;padding:8px ${margin}px;border-top:1px dashed #DBDBDB;">
            <span style="font-family:monospace;font-size:10px;color:#757575;">← ${margin}px margin</span>
            <span style="font-family:monospace;font-size:10px;color:#757575;">${margin}px margin →</span>
          </div>
        </div>
      </div>

      <!-- Specs table -->
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:32px;">
        <thead>
          <tr style="background:#F5F5F5;">
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;">Elemento</th>
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;">Medida</th>
            <th style="text-align:left;padding:10px 12px;font-weight:700;color:#292929;border-bottom:2px solid #DBDBDB;">Cálculo</th>
          </tr>
        </thead>
        <tbody>
          ${[
            ["Ancho Total (Canvas)", "412px", "—"],
            ["Márgenes Laterales", "16px", "16 + 16 = 32"],
            ["Contenedor Útil", "380px", "412 − 32 = 380"],
            ["Gutters (entre cols)", "16px", "16 × 3 = 48"],
            ["Ancho de Columna", "83px", "(380 − 48) / 4 = 83"],
            ["Alto (Height)", "912px", "Múltiplo de 8 (114 × 8)"],
            ["Punto de Corte (Fold)", "720px", "Zona segura sin scroll"],
          ].map((row, i) => `
            <tr style="background:${i%2===0?'#fff':'#FAFAFA'};">
              <td style="padding:10px 12px;color:#292929;border-bottom:1px solid #F5F5F5;font-weight:${i<5?400:400};">${row[0]}</td>
              <td style="padding:10px 12px;color:#292929;border-bottom:1px solid #F5F5F5;font-family:monospace;font-weight:700;">${row[1]}</td>
              <td style="padding:10px 12px;color:#757575;border-bottom:1px solid #F5F5F5;font-family:monospace;">${row[2]}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- The Margin Lock rule -->
      <div style="
        background:#FFF8E7;
        border-left:4px solid #FFBC0D;
        padding:16px 20px;
        border-radius:0 8px 8px 0;
      ">
        <div style="font-size:12px;font-weight:700;color:#292929;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em;">🛠️ The Margin Lock</div>
        <div style="font-size:13px;color:#292929;line-height:1.5;">
          El margen exterior de <strong>16px es sagrado e inamovible</strong>. Todo el contenido debe alinearse a este margen, excepto los elementos <strong>Full-bleed</strong> (banners, galerías) que llegan al borde del cristal.
        </div>
      </div>
    </div>
  `;
}

function renderFluidScaling() {
  const breakpoints = [
    { device: "Android estándar", width: 412, cols: 4, margin: 16, content: 380 },
    { device: "iPhone 16",        width: 390, cols: 4, margin: 16, content: 358 },
    { device: "iPhone Pro Max",   width: 440, cols: 4, margin: 16, content: 408 },
    { device: "Tablet",           width: 768, cols: 8, margin: 24, content: 720 },
  ];

  return `
    <div style="background:#fff;padding:32px;font-family:sans-serif;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 8px;">Fluid Scaling</h2>
      <p style="font-size:13px;color:#757575;margin:0 0 24px;">Cómo escala el grid en distintos dispositivos</p>
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${breakpoints.map(bp => `
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:13px;font-weight:700;color:#292929;">${bp.device}</span>
              <span style="font-family:monospace;font-size:11px;color:#757575;">${bp.width}px · ${bp.cols} cols · ${bp.margin}px margin</span>
            </div>
            <div style="height:40px;background:#F5F5F5;border-radius:4px;display:flex;overflow:hidden;width:100%;max-width:${bp.width * 0.8}px;">
              <div style="width:${(bp.margin/bp.width)*100}%;background:rgba(219,0,7,0.15);"></div>
              ${Array.from({length:bp.cols}).map(() => `
                <div style="flex:1;background:rgba(255,188,13,0.3);border:1px solid rgba(255,188,13,0.5);margin:4px 2px;border-radius:2px;"></div>
              `).join("")}
              <div style="width:${(bp.margin/bp.width)*100}%;background:rgba(219,0,7,0.15);"></div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// ─── Stories ──────────────────────────────────────────────────────────────────
export const MasterFrame = {
  name: "Master Frame 412px",
  render: () => renderGridVisual(),
};

export const FluidScaling = {
  name: "Fluid Scaling",
  render: () => renderFluidScaling(),
};

export const ColumnExamples = {
  name: "Column Examples",
  render: () => `
    <div style="background:#fff;padding:32px;font-family:sans-serif;max-width:500px;">
      <h2 style="font-size:18px;font-weight:700;color:#292929;margin:0 0 24px;">Ejemplos de uso de columnas</h2>

      <div style="margin-bottom:24px;">
        <div style="font-size:12px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">4 columnas (full)</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:0 16px;">
          ${Array.from({length:4}).map((_,i) => `<div style="height:48px;background:rgba(255,188,13,0.4);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#292929;">${i+1}</div>`).join("")}
        </div>
      </div>

      <div style="margin-bottom:24px;">
        <div style="font-size:12px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">2 columnas (mitad)</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;padding:0 16px;">
          ${Array.from({length:2}).map((_,i) => `<div style="height:80px;background:rgba(255,188,13,0.4);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#292929;">182px</div>`).join("")}
        </div>
      </div>

      <div style="margin-bottom:24px;">
        <div style="font-size:12px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">1 columna (full-width)</div>
        <div style="padding:0 16px;">
          <div style="height:80px;background:rgba(255,188,13,0.4);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#292929;">380px</div>
        </div>
      </div>

      <div>
        <div style="font-size:12px;font-weight:700;color:#757575;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.05em;">Full-bleed (sin márgenes)</div>
        <div style="height:80px;background:rgba(219,0,7,0.15);border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#DB0007;">412px — llega al borde del cristal</div>
      </div>
    </div>
  `,
};
