// ============================================================
// DesignTokens.swift
// Archway Design System — Foundations Library
// Auto-generated from Figma: [Archway] Foundations Library
// Source: https://www.figma.com/design/Us1oNLc2wgmgG3aMuT5dJv/
// ============================================================

import SwiftUI
import UIKit

// MARK: - Design Tokens

public enum DesignTokens {

    // MARK: - Colors

    public enum Color {

        // MARK: Primary
        /// #FFBC0D — McDonald's Gold. Primary brand color, CTAs, highlights.
        public static let primaryGold          = SwiftUI.Color(hex: "#FFBC0D")
        /// #292929 — McDonald's Black. Primary text, backgrounds.
        public static let primaryBlack         = SwiftUI.Color(hex: "#292929")
        /// #DB0007 — McDonald's Red. Destructive actions, alerts, brand accent.
        public static let primaryRed           = SwiftUI.Color(hex: "#DB0007")
        /// #FFFFFF — White. Surfaces, cards, icon fills.
        public static let primaryWhite         = SwiftUI.Color(hex: "#FFFFFF")

        // MARK: Secondary
        /// #6F6F6F — Dark Grey. Secondary text, captions.
        public static let secondaryDarkGrey    = SwiftUI.Color(hex: "#6F6F6F")
        /// #ADADAD — Mid Grey. Dividers, placeholder text.
        public static let secondaryGrey        = SwiftUI.Color(hex: "#ADADAD")
        /// #D6D6D6 — Light Grey. Borders, disabled states.
        public static let secondaryLightGrey   = SwiftUI.Color(hex: "#D6D6D6")
        /// #006BAE — Blue. Links, informational elements.
        public static let secondaryBlue        = SwiftUI.Color(hex: "#006BAE")
        /// #FE8234 — Orange. Promotional accents.
        public static let secondaryOrange      = SwiftUI.Color(hex: "#FE8234")
        /// #F9F9F9 — Ivory. Background surfaces, headers.
        public static let secondaryIvory       = SwiftUI.Color(hex: "#F9F9F9")

        // MARK: Tertiary / Semantic
        /// #1F6437 — Green. Success states.
        public static let tertiaryGreen        = SwiftUI.Color(hex: "#1F6437")
        /// #A9C141 — Light Green. Success toast border, positive indicators.
        public static let tertiaryLightGreen   = SwiftUI.Color(hex: "#A9C141")
        /// #9A0A4D — Fuschia. Tertiary accent.
        public static let tertiaryFuschia      = SwiftUI.Color(hex: "#9A0A4D")

        // MARK: Accessible Accents
        /// #C08B00 — Accent Gold (accessible, AA contrast on dark).
        public static let accentGold           = SwiftUI.Color(hex: "#C08B00")
        /// #FA4D56 — Accessible Red. Error indicators (AA compliant).
        public static let accentRed            = SwiftUI.Color(hex: "#FA4D56")

        // MARK: Gold Scale
        public static let gold50               = SwiftUI.Color(hex: "#FFF8E7")
        public static let gold100              = SwiftUI.Color(hex: "#FFF5DB")
        public static let gold200              = SwiftUI.Color(hex: "#FFE7A8")
        public static let gold300              = SwiftUI.Color(hex: "#FFD976")
        public static let gold400              = SwiftUI.Color(hex: "#FFCB43")
        public static let gold500              = SwiftUI.Color(hex: "#FFBC0D") // primary
        public static let gold600              = SwiftUI.Color(hex: "#DB9E00")
        public static let gold700              = SwiftUI.Color(hex: "#A87A00")
        public static let gold800              = SwiftUI.Color(hex: "#755500")
        public static let gold900              = SwiftUI.Color(hex: "#423000")

        // MARK: Red Scale
        public static let red50                = SwiftUI.Color(hex: "#FFF0F0")
        public static let red100               = SwiftUI.Color(hex: "#FFDBDC")
        public static let red200               = SwiftUI.Color(hex: "#FFA9AB")
        public static let red300               = SwiftUI.Color(hex: "#FF757A")
        public static let red400               = SwiftUI.Color(hex: "#FF4248")
        public static let red500               = SwiftUI.Color(hex: "#FF1017")
        public static let red600               = SwiftUI.Color(hex: "#DB0007") // primary
        public static let red700               = SwiftUI.Color(hex: "#750004")
        public static let red800               = SwiftUI.Color(hex: "#420002")

        // MARK: Neutral/Grey Scale
        public static let neutral50            = SwiftUI.Color(hex: "#F5F5F5")
        public static let neutral100           = SwiftUI.Color(hex: "#DBDBDB")
        public static let neutral200           = SwiftUI.Color(hex: "#C2C2C2")
        public static let neutral300           = SwiftUI.Color(hex: "#A8A8A8")
        public static let neutral400           = SwiftUI.Color(hex: "#8F8F8F")
        public static let neutral500           = SwiftUI.Color(hex: "#757575")
        public static let neutral600           = SwiftUI.Color(hex: "#5C5C5C")
        public static let neutral700           = SwiftUI.Color(hex: "#424242")
        public static let neutral900           = SwiftUI.Color(hex: "#0F0F0F")

        // MARK: Green Scale
        public static let green50              = SwiftUI.Color(hex: "#EFFAF3")
        public static let green100             = SwiftUI.Color(hex: "#C8EED6")
        public static let green200             = SwiftUI.Color(hex: "#A1E2B8")
        public static let green300             = SwiftUI.Color(hex: "#7AD69A")
        public static let green400             = SwiftUI.Color(hex: "#53CA7D")
        public static let green500             = SwiftUI.Color(hex: "#37B362")
        public static let green600             = SwiftUI.Color(hex: "#2B8C4D") // primary green
        public static let green700             = SwiftUI.Color(hex: "#1F6437")
        public static let green800             = SwiftUI.Color(hex: "#133E22")

        // MARK: Blue Scale
        public static let blue50               = SwiftUI.Color(hex: "#E8F0FC")
        public static let blue100              = SwiftUI.Color(hex: "#CDDEF9")
        public static let blue200              = SwiftUI.Color(hex: "#A0C0F3")
        public static let blue300              = SwiftUI.Color(hex: "#72A2EE")
        public static let blue400              = SwiftUI.Color(hex: "#4584E8")
        public static let blue500              = SwiftUI.Color(hex: "#1B67DF")
        public static let blue600              = SwiftUI.Color(hex: "#1652B1")
        public static let blue700              = SwiftUI.Color(hex: "#103C82")
        public static let blue800              = SwiftUI.Color(hex: "#0B2856")
        public static let blue900              = SwiftUI.Color(hex: "#051329")

        // MARK: Links
        /// #054ADA — Link default / hover.
        public static let linkHover            = SwiftUI.Color(hex: "#054ADA")
    }

    // MARK: - UIColor aliases (UIKit)

    public enum UIColor {
        public static let primaryGold          = UIKit.UIColor(hex: "#FFBC0D")
        public static let primaryBlack         = UIKit.UIColor(hex: "#292929")
        public static let primaryRed           = UIKit.UIColor(hex: "#DB0007")
        public static let primaryWhite         = UIKit.UIColor(hex: "#FFFFFF")
        public static let secondaryDarkGrey    = UIKit.UIColor(hex: "#6F6F6F")
        public static let secondaryGrey        = UIKit.UIColor(hex: "#ADADAD")
        public static let secondaryLightGrey   = UIKit.UIColor(hex: "#D6D6D6")
        public static let secondaryBlue        = UIKit.UIColor(hex: "#006BAE")
        public static let secondaryIvory       = UIKit.UIColor(hex: "#F9F9F9")
        public static let tertiaryGreen        = UIKit.UIColor(hex: "#1F6437")
        public static let tertiaryLightGreen   = UIKit.UIColor(hex: "#A9C141")
        public static let accentGold           = UIKit.UIColor(hex: "#C08B00")
        public static let accentRed            = UIKit.UIColor(hex: "#FA4D56")
        public static let linkHover            = UIKit.UIColor(hex: "#054ADA")
    }

    // MARK: - Typography

    public enum Typography {

        /// Font family used throughout the Archway Design System.
        public static let fontFamily = "Speedee"

        // MARK: Font Sizes (in points)
        public enum FontSize {
            /// Display Large — 36pt
            public static let displayL: CGFloat  = 36
            /// Display Medium — 30pt
            public static let displayM: CGFloat  = 30
            /// Heading Large — 24pt
            public static let headingL: CGFloat  = 24
            /// Heading Medium — 20pt
            public static let headingM: CGFloat  = 20
            /// Heading Small — 18pt
            public static let headingS: CGFloat  = 18
            /// Body Medium — 16pt
            public static let bodyM: CGFloat     = 16
            /// Body Small — 14pt
            public static let bodyS: CGFloat     = 14
            /// Body XSmall / Legal — 12pt
            public static let bodyXS: CGFloat    = 12
            /// Label Large — 16pt
            public static let labelL: CGFloat    = 16
            /// Label Medium — 14pt
            public static let labelM: CGFloat    = 14
            /// Label Small — 12pt
            public static let labelS: CGFloat    = 12
        }

        // MARK: Line Heights (as multipliers for SwiftUI / CGFloat for UIKit)
        public enum LineHeight {
            /// Display Large: 44pt (factor ≈ 1.22)
            public static let displayL: CGFloat  = 44
            /// Display Medium: 36pt (factor ≈ 1.20)
            public static let displayM: CGFloat  = 36
            /// Heading Large: 32pt (factor ≈ 1.33)
            public static let headingL: CGFloat  = 32
            /// Heading Medium: 28pt (factor ≈ 1.40)
            public static let headingM: CGFloat  = 28
            /// Heading Small: 24pt (factor ≈ 1.33)
            public static let headingS: CGFloat  = 24
            /// Body Medium: 24pt (factor = 1.50)
            public static let bodyM: CGFloat     = 24
            /// Body Small: 20pt (factor ≈ 1.43)
            public static let bodyS: CGFloat     = 20
            /// Body XSmall: 16pt (factor ≈ 1.33)
            public static let bodyXS: CGFloat    = 16
            /// Label Large: 24pt
            public static let labelL: CGFloat    = 24
            /// Label Medium: 20pt
            public static let labelM: CGFloat    = 20
            /// Label Small: 16pt
            public static let labelS: CGFloat    = 16
        }

        // MARK: Font Weights
        public enum Weight {
            public static let regular: SwiftUI.Font.Weight = .regular
            public static let bold:    SwiftUI.Font.Weight = .bold
        }

        // MARK: Letter Spacing (tracking, in pt)
        public enum Tracking {
            /// Display: 0pt (no tracking)
            public static let display: CGFloat  = 0
            /// Heading: 0pt (no tracking)
            public static let heading: CGFloat  = 0
            /// Body / Label: ~0.25pt
            public static let body: CGFloat     = 0.25
            /// XS / Legal: ~0.25pt
            public static let xs: CGFloat       = 0.25
        }

        // MARK: Composite Text Styles (SwiftUI)
        public static var displayL: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.displayL, relativeTo: .largeTitle).weight(.bold)
        }
        public static var displayM: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.displayM, relativeTo: .title).weight(.bold)
        }
        public static var headingL: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.headingL, relativeTo: .title2).weight(.bold)
        }
        public static var headingM: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.headingM, relativeTo: .title3).weight(.bold)
        }
        public static var headingS: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.headingS, relativeTo: .headline).weight(.bold)
        }
        public static var headingS2: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.headingS, relativeTo: .headline).weight(.regular)
        }
        public static var bodyM: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.bodyM, relativeTo: .body).weight(.regular)
        }
        public static var bodyM2: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.bodyM, relativeTo: .body).weight(.bold)
        }
        public static var bodyS: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.bodyS, relativeTo: .subheadline).weight(.regular)
        }
        public static var bodyS2: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.bodyS, relativeTo: .subheadline).weight(.bold)
        }
        public static var bodyXS: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.bodyXS, relativeTo: .caption).weight(.bold)
        }
        public static var labelL: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.labelL, relativeTo: .body).weight(.regular)
        }
        public static var labelM: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.labelM, relativeTo: .callout).weight(.regular)
        }
        public static var labelS: SwiftUI.Font {
            .custom(fontFamily, size: FontSize.labelS, relativeTo: .caption).weight(.regular)
        }
    }

    // MARK: - Spacing

    /// Spacing scale based on an 8pt grid.
    /// Usage: padding, margins, gaps between components.
    public enum Spacing {
        /// spacing-0 → 0pt
        public static let spacing0:  CGFloat =  0
        /// spacing-4 → 4pt  (exception: icon-text gap, label-input gap)
        public static let spacing4:  CGFloat =  4
        /// spacing-8 → 8pt  (title-to-paragraph, internal rhythm)
        public static let spacing8:  CGFloat =  8
        /// spacing-16 → 16pt (sacred lateral margin, grid gutters)
        public static let spacing16: CGFloat = 16
        /// spacing-24 → 24pt (content group separator)
        public static let spacing24: CGFloat = 24
        /// spacing-32 → 32pt (thematic division between sections)
        public static let spacing32: CGFloat = 32
        /// spacing-40 → 40pt (header ↔ marketing block gap)
        public static let spacing40: CGFloat = 40
        /// spacing-48 → 48pt (reading zone ↔ decision zone separator)
        public static let spacing48: CGFloat = 48
        /// spacing-56 → 56pt (functional height reference)
        public static let spacing56: CGFloat = 56
        /// spacing-64 → 64pt (low density / high visual impact)
        public static let spacing64: CGFloat = 64
    }

    // MARK: - Corner Radius

    /// Corner radius scale based on multiples of 4.
    /// Follows the Balance Rule: inner components use a radius 4pt smaller than their container.
    public enum Radius {
        /// Radius-XS → 4pt — Micro-components: Badges, quantity indicators, "New" tags.
        public static let xs: CGFloat =  4
        /// Radius-S  → 8pt — Nested elements: Primary buttons, text inputs, child components.
        public static let s:  CGFloat =  8
        /// Radius-M  → 12pt — Standard (default): Product cards, message cards, banners, snackbars.
        public static let m:  CGFloat = 12
        /// Radius-L  → 16pt — Large containers: Bottom sheets, confirmation dialogs, full-screen modals.
        public static let l:  CGFloat = 16
        /// Radius full (pill shape) — use for chips, tags, floating badges.
        public static let full: CGFloat = 9999
    }
}

// MARK: - SwiftUI Color Extension

extension SwiftUI.Color {
    /// Initialize a Color from a hex string (e.g. "#FFBC0D" or "FFBC0D").
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let r, g, b, a: Double
        switch hex.count {
        case 6:
            (r, g, b, a) = (
                Double((int >> 16) & 0xFF) / 255,
                Double((int >> 8)  & 0xFF) / 255,
                Double(int         & 0xFF) / 255,
                1.0
            )
        case 8:
            (r, g, b, a) = (
                Double((int >> 24) & 0xFF) / 255,
                Double((int >> 16) & 0xFF) / 255,
                Double((int >> 8)  & 0xFF) / 255,
                Double(int         & 0xFF) / 255
            )
        default:
            (r, g, b, a) = (0, 0, 0, 1)
        }
        self.init(red: r, green: g, blue: b, opacity: a)
    }
}

// MARK: - UIKit UIColor Extension

extension UIKit.UIColor {
    /// Initialize a UIColor from a hex string (e.g. "#FFBC0D" or "FFBC0D").
    convenience init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let r, g, b, a: CGFloat
        switch hex.count {
        case 6:
            (r, g, b, a) = (
                CGFloat((int >> 16) & 0xFF) / 255,
                CGFloat((int >> 8)  & 0xFF) / 255,
                CGFloat(int         & 0xFF) / 255,
                1.0
            )
        case 8:
            (r, g, b, a) = (
                CGFloat((int >> 24) & 0xFF) / 255,
                CGFloat((int >> 16) & 0xFF) / 255,
                CGFloat((int >> 8)  & 0xFF) / 255,
                CGFloat(int         & 0xFF) / 255
            )
        default:
            (r, g, b, a) = (0, 0, 0, 1)
        }
        self.init(red: r, green: g, blue: b, alpha: a)
    }
}

// MARK: - Usage Examples
/*

 // SwiftUI
 Text("Grandes promociones")
     .font(DesignTokens.Typography.displayL)
     .foregroundColor(DesignTokens.Color.primaryGold)
     .padding(.horizontal, DesignTokens.Spacing.spacing16)

 RoundedRectangle(cornerRadius: DesignTokens.Radius.m)
     .fill(DesignTokens.Color.primaryWhite)

 // UIKit
 label.font = UIFont(name: DesignTokens.Typography.fontFamily, size: DesignTokens.Typography.FontSize.headingL)
 view.backgroundColor = DesignTokens.UIColor.primaryGold
 view.layer.cornerRadius = DesignTokens.Radius.m

*/
