# Spacing

> **Fuente de verdad:** [Figma — Spacing](https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/-Archway--Foundations--Library?node-id=245-9578)

Sistema basado en una **grilla de 8px** como unidad base.

## Escala

| Token | Valor | Uso |
|-------|-------|-----|
| spacing-0  | 0px  | Grandes promociones |
| spacing-4  | 4px  | Espacio entre ícono y texto, o label e input |
| spacing-8  | 8px  | Espacio entre título y párrafo (ritmo interno) |
| spacing-16 | 16px | **Margen sagrado lateral** y gutters de la grilla |
| spacing-24 | 24px | Separación entre grupos de contenido o secciones |
| spacing-32 | 32px | División temática: entre un banner y el inicio de una lista |
| spacing-40 | 40px | Entre el Header y bloques de marketing |
| spacing-48 | 48px | Separa zona de lectura de zona de decisión final |
| spacing-56 | 56px | Altura funcional |
| spacing-64 | 64px | Momentos de baja densidad y alto impacto visual |

## Vertical Rhythm
Margen vertical estándar de **16px** entre módulos principales.

## Implementación

### SwiftUI
```swift
enum DSSpacing {
    static let s0: CGFloat = 0; static let s4: CGFloat = 4; static let s8: CGFloat = 8
    static let s16: CGFloat = 16; static let s24: CGFloat = 24; static let s32: CGFloat = 32
    static let s40: CGFloat = 40; static let s48: CGFloat = 48; static let s56: CGFloat = 56; static let s64: CGFloat = 64
}
```

### Jetpack Compose
```kotlin
object DSSpacing {
    val s0=0.dp; val s4=4.dp; val s8=8.dp; val s16=16.dp; val s24=24.dp
    val s32=32.dp; val s40=40.dp; val s48=48.dp; val s56=56.dp; val s64=64.dp
}
```

### CSS
```css
:root {
  --spacing-0:0px; --spacing-4:4px; --spacing-8:8px; --spacing-16:16px;
  --spacing-24:24px; --spacing-32:32px; --spacing-40:40px;
  --spacing-48:48px; --spacing-56:56px; --spacing-64:64px;
}
```
