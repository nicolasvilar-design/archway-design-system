// ============================================================
// DesignTokens.kt
// Archway Design System — Foundations Library
// Auto-generated from Figma: [Archway] Foundations Library
// Source: https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/
// Prefix: ds_
//
// Usage with Jetpack Compose:
//   Text("Hola", color = DesignTokens.Color.PrimaryGold)
//   Spacer(modifier = Modifier.height(DesignTokens.Spacing.Spacing16))
//   Box(modifier = Modifier.clip(RoundedCornerShape(DesignTokens.Radius.M)))
// ============================================================

package com.archway.designsystem.tokens

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object DesignTokens {

    // ═══════════════════════════════════════════════
    // COLORS
    // ═══════════════════════════════════════════════

    object Color {

        // Primary
        /** #FFBC0D — McDonald's Gold. CTAs, highlights. */
        val PrimaryGold        = Color(0xFFFFBC0D)
        /** #292929 — McDonald's Black. Primary text. */
        val PrimaryBlack       = Color(0xFF292929)
        /** #DB0007 — McDonald's Red. Destructive / alerts. */
        val PrimaryRed         = Color(0xFFDB0007)
        /** #FFFFFF — White. Surfaces, cards. */
        val PrimaryWhite       = Color(0xFFFFFFFF)

        // Secondary
        /** #6F6F6F — Dark Grey. Secondary text, captions. */
        val SecondaryDarkGrey  = Color(0xFF6F6F6F)
        /** #ADADAD — Mid Grey. Dividers, placeholder. */
        val SecondaryGrey      = Color(0xFFADADAD)
        /** #D6D6D6 — Light Grey. Borders, disabled. */
        val SecondaryLightGrey = Color(0xFFD6D6D6)
        /** #006BAE — Blue. Links, informational. */
        val SecondaryBlue      = Color(0xFF006BAE)
        /** #FE8234 — Orange. Promotional accents. */
        val SecondaryOrange    = Color(0xFFFE8234)
        /** #F9F9F9 — Ivory. Background surfaces. */
        val SecondaryIvory     = Color(0xFFF9F9F9)

        // Tertiary / Semantic
        /** #1F6437 — Green. Success states. */
        val TertiaryGreen      = Color(0xFF1F6437)
        /** #A9C141 — Light Green. Positive indicators. */
        val TertiaryLightGreen = Color(0xFFA9C141)
        /** #9A0A4D — Fuschia. Tertiary accent. */
        val TertiaryFuschia    = Color(0xFF9A0A4D)
        /** #E2EABF — Disabled state. */
        val Disabled           = Color(0xFFE2EABF)

        // Accessible Accents
        /** #C08B00 — Accent Gold (AA on dark). */
        val AccentGold         = Color(0xFFC08B00)
        /** #FA4D56 — Accessible Red (AA compliant). */
        val AccentRed          = Color(0xFFFA4D56)
        /** #054ADA — Link default / hover. */
        val LinkHover          = Color(0xFF054ADA)

        // Gold Scale
        val Gold50  = Color(0xFFFFF8E7)
        val Gold100 = Color(0xFFFFF5DB)
        val Gold200 = Color(0xFFFFE7A8)
        val Gold300 = Color(0xFFFFD976)
        val Gold400 = Color(0xFFFFCB43)
        val Gold500 = Color(0xFFFFBC0D) // primary
        val Gold600 = Color(0xFFDB9E00)
        val Gold700 = Color(0xFFA87A00)
        val Gold800 = Color(0xFF755500)
        val Gold900 = Color(0xFF423000)

        // Red Scale
        val Red50  = Color(0xFFFFF0F0)
        val Red100 = Color(0xFFFFDBDC)
        val Red200 = Color(0xFFFFA9AB)
        val Red300 = Color(0xFFFF757A)
        val Red400 = Color(0xFFFF4248)
        val Red500 = Color(0xFFFF1017)
        val Red600 = Color(0xFFDB0007) // primary
        val Red700 = Color(0xFF750004)
        val Red800 = Color(0xFF420002)

        // Neutral Scale
        val Neutral50  = Color(0xFFF5F5F5)
        val Neutral100 = Color(0xFFDBDBDB)
        val Neutral200 = Color(0xFFC2C2C2)
        val Neutral300 = Color(0xFFA8A8A8)
        val Neutral400 = Color(0xFF8F8F8F)
        val Neutral500 = Color(0xFF757575)
        val Neutral600 = Color(0xFF5C5C5C)
        val Neutral700 = Color(0xFF424242)
        val Neutral900 = Color(0xFF0F0F0F)

        // Green Scale
        val Green50  = Color(0xFFEFFAF3)
        val Green100 = Color(0xFFC8EED6)
        val Green200 = Color(0xFFA1E2B8)
        val Green300 = Color(0xFF7AD69A)
        val Green400 = Color(0xFF53CA7D)
        val Green500 = Color(0xFF37B362)
        val Green600 = Color(0xFF2B8C4D) // primary
        val Green700 = Color(0xFF1F6437)
        val Green800 = Color(0xFF133E22)

        // Blue Scale
        val Blue50  = Color(0xFFE8F0FC)
        val Blue100 = Color(0xFFCDDEF9)
        val Blue200 = Color(0xFFA0C0F3)
        val Blue300 = Color(0xFF72A2EE)
        val Blue400 = Color(0xFF4584E8)
        val Blue500 = Color(0xFF1B67DF)
        val Blue600 = Color(0xFF1652B1)
        val Blue700 = Color(0xFF103C82)
        val Blue800 = Color(0xFF0B2856)
        val Blue900 = Color(0xFF051329)
    }

    // ═══════════════════════════════════════════════
    // TYPOGRAPHY
    // ═══════════════════════════════════════════════

    object Typography {

        const val FontFamily = "Speedee"

        // Font sizes
        val DisplayL  get() = TextStyle(fontSize = 36.sp, lineHeight = 44.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.sp)
        val DisplayM  get() = TextStyle(fontSize = 30.sp, lineHeight = 36.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.sp)
        val HeadingL  get() = TextStyle(fontSize = 24.sp, lineHeight = 32.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.sp)
        val HeadingM  get() = TextStyle(fontSize = 20.sp, lineHeight = 28.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.sp)
        val HeadingS  get() = TextStyle(fontSize = 18.sp, lineHeight = 24.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.sp)
        val HeadingS2 get() = TextStyle(fontSize = 18.sp, lineHeight = 24.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
        val BodyM     get() = TextStyle(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
        val BodyM2    get() = TextStyle(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.Bold,   letterSpacing = 0.25.sp)
        val BodyS     get() = TextStyle(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
        val BodyS2    get() = TextStyle(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.Bold,   letterSpacing = 0.25.sp)
        val BodyXS    get() = TextStyle(fontSize = 12.sp, lineHeight = 16.sp, fontWeight = FontWeight.Bold,   letterSpacing = 0.25.sp)
        val LabelL    get() = TextStyle(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
        val LabelM    get() = TextStyle(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
        val LabelS    get() = TextStyle(fontSize = 12.sp, lineHeight = 16.sp, fontWeight = FontWeight.Normal, letterSpacing = 0.25.sp)
    }

    // ═══════════════════════════════════════════════
    // SPACING — 8dp grid
    // ═══════════════════════════════════════════════

    object Spacing {
        /** ds_spacing_0 — 0dp */
        val Spacing0:  Dp = 0.dp
        /** ds_spacing_4 — 4dp — Icon-text gap, label-input gap */
        val Spacing4:  Dp = 4.dp
        /** ds_spacing_8 — 8dp — Title-to-paragraph, internal rhythm */
        val Spacing8:  Dp = 8.dp
        /** ds_spacing_16 — 16dp — Sacred lateral margin, grid gutters */
        val Spacing16: Dp = 16.dp
        /** ds_spacing_24 — 24dp — Content group separator */
        val Spacing24: Dp = 24.dp
        /** ds_spacing_32 — 32dp — Thematic section division */
        val Spacing32: Dp = 32.dp
        /** ds_spacing_40 — 40dp — Header ↔ marketing block */
        val Spacing40: Dp = 40.dp
        /** ds_spacing_48 — 48dp — Reading zone ↔ decision zone */
        val Spacing48: Dp = 48.dp
        /** ds_spacing_56 — 56dp — Functional height reference */
        val Spacing56: Dp = 56.dp
        /** ds_spacing_64 — 64dp — Low density / high visual impact */
        val Spacing64: Dp = 64.dp
    }

    // ═══════════════════════════════════════════════
    // CORNER RADIUS — scale of 4
    // Balance Rule: inner = outer − 4dp
    // ═══════════════════════════════════════════════

    object Radius {
        /** ds_radius_xs — 4dp — Badges, quantity indicators, "New" tags */
        val XS:   Dp = 4.dp
        /** ds_radius_s  — 8dp — Buttons, inputs, child components */
        val S:    Dp = 8.dp
        /** ds_radius_m  — 12dp — Product cards, banners, snackbars (default) */
        val M:    Dp = 12.dp
        /** ds_radius_l  — 16dp — Bottom sheets, dialogs, modals */
        val L:    Dp = 16.dp
        /** ds_radius_full — 999dp — Pills, chips, floating badges */
        val Full: Dp = 999.dp
    }
}
