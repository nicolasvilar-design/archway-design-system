# Grid System — The ARCH Grid

> **Fuente de verdad:** [Figma — Grid *base*](https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/-Archway--Foundations--Library?node-id=2067-7420)

---

## Master Frame — Base 412px

Para unificar y ser eficientes, el ancho de **412px** es el estándar de Arcos Dorados por tres razones técnicas:

- **Alineación con Material Design 3:** Google usa 412px como su estándar. Dado que Android tiene la mayor cuota de mercado en Latinoamérica, hablar el mismo idioma que el sistema operativo dominante facilita la implementación.
- **El "Punto Medio" con iOS:** 412px se sitúa casi perfectamente entre el iPhone 17 (402px) y el Pro Max (440px). Es una medida "puente" que no rompe el diseño en ninguno de los dos extremos de Apple.
- **Matemática Limpia:** 412 es múltiplo de 4 (4 x 103), lo que ayuda a que el renderizado de píxeles sea nítido en la mayoría de las pantallas.

| Propiedad            | Valor  | Razón Técnica                                         |
|----------------------|--------|-------------------------------------------------------|
| Ancho (Width)        | 412px  | Estándar Material Design 3 y punto medio iOS          |
| Alto (Height)        | 912px  | Múltiplo perfecto de 8 (114 x 8)                      |
| Punto de Corte (Fold)| 720px  | Zona segura para contenido crítico sin scroll         |

---

## Anatomía de la Grilla

| Elemento                 | Medida | Cálculo              |
|--------------------------|--------|----------------------|
| Ancho Total (Canvas)     | 412px  | —                    |
| Márgenes Laterales       | 16px   | 16 + 16 = 32         |
| Contenedor Útil          | 380px  | 412 − 32 = 380       |
| Gutters (entre columnas) | 16px   | 16 × 3 espacios = 48 |
| Ancho de cada Columna    | 83px   | (380 − 48) / 4 = 83  |

---

## The ARCH Grid

- **Columnas:** 4
- **Márgenes Laterales:** 16px (Fijos)
- **Gutters:** 16px
- **Contenedor de Contenido:** 380px
- **Ancho por columna:** `(412 - 32 - 48) / 4 = 83px`

---

## Fluid Scaling

| Breakpoint | Dispositivo         | Columnas | Margen |
|------------|---------------------|----------|--------|
| 412px      | Android estándar / iOS medio | 4 | 16px |
| 390px      | iPhone 16           | 4        | 16px   |
| 440px      | iPhone Pro Max      | 4        | 16px   |
| 768px+     | Tablet              | 8        | 24px   |

---

## 🛠️ The Margin Lock

> **"El margen exterior de 16px es sagrado e inamovible. Todo el contenido debe alinearse a este margen, excepto los elementos de sangrado completo (Full-bleed) como banners promocionales o galerías de imágenes que necesiten llegar hasta el borde del cristal."**

---

## Implementación

### SwiftUI
```swift
enum DSGrid {
    static let columns = 4
    static let margin: CGFloat = 16
    static let gutter: CGFloat = 16
    static let masterWidth: CGFloat = 412
    static let contentWidth: CGFloat = masterWidth - (margin * 2)  // 380px
    static let columnWidth: CGFloat = (contentWidth - (gutter * 3)) / 4  // 83px
}
```

### Jetpack Compose
```kotlin
object DSGrid {
    val columns = 4
    val margin = 16.dp
    val gutter = 16.dp
    val masterWidth = 412.dp
    val contentWidth = 380.dp
    val columnWidth = 83.dp
}
```

### CSS
```css
:root {
  --grid-columns: 4;
  --grid-margin: 16px;
  --grid-gutter: 16px;
  --grid-master-width: 412px;
  --grid-content-width: 380px;
  --grid-column-width: 83px;
}
```
