# Corner Radius

> **Fuente de verdad:** [Figma — Corner Radius](https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/-Archway--Foundations--Library?node-id=2038-24944)

La forma de los componentes **comunica jerarquía y relación entre elementos**. Sistema basado en escala de 4 para nitidez en pantallas de alta densidad.

## Escala

| Token | Valor | Uso |
|-------|-------|-----|
| Radius-XS | 4px  | Micro-componentes: Badges, etiquetas de "Nuevo", indicadores de cantidad |
| Radius-S  | 8px  | Elementos Anidados: Botones principales, inputs de texto |
| Radius-M  | 12px | **El Estándar (Default):** Cards de producto, banners, snackbars |
| Radius-L  | 16px | Grandes Contenedores: Bottom sheets, diálogos, modales |

## Implementación

### SwiftUI
```swift
enum DSRadius {
    static let xs: CGFloat = 4; static let s: CGFloat = 8
    static let m: CGFloat = 12; static let l: CGFloat = 16
}
```

### Jetpack Compose
```kotlin
object DSRadius { val xs=4.dp; val s=8.dp; val m=12.dp; val l=16.dp }
```

### CSS
```css
:root { --radius-xs:4px; --radius-s:8px; --radius-m:12px; --radius-l:16px; }
```
