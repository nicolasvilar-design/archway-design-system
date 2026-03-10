// stories/components/Badge.stories.js
// Archway Design System — Badge Component (Arrow variants)
// Figma: [Archway] Foundations Library → Utilities → Component 1 (node 2038:25364)

export default {
  title: "Components/Badge",
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Texto del badge",
    },
    direction: {
      control: { type: "select" },
      options: ["left", "right", "up", "down"],
      description: "Dirección de la flecha (Fd=variant-left/right/up/down)",
    },
    background: {
      control: { type: "text" },
      description: "Color de fondo hex (ej: #FFBC0D)",
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
# Badge (Arrow)

Badge con flecha en cuatro direcciones.

**Figma:** \`[Archway] Foundations Library → Utilities → Component 1\`

| Variante         | Figma name              |
|------------------|-------------------------|
| Flecha izquierda | badge - Fd=variant-left  |
| Flecha derecha   | badge - Fd=variant-right |
| Flecha arriba    | badge - Fd=variant-up    |
| Flecha abajo     | badge - Fd=variant-down  |

| Propiedad     | Token                  | Valor   |
|---------------|------------------------|---------|
| Background    | --color-gold-brand     | #FFBC0D |
| Text color    | --color-black-brand    | #292929 |
| Border radius | --radius-sm            | 8px     |
| Padding       | --spacing-8            | 8px     |
| Font size     | 13px / SemiBold        |         |

---

## SwiftUI

\`\`\`swift
import SwiftUI

enum DSBadgeDirection {
    case left, right, up, down
}

struct DSBadge: View {
    let label: String
    var direction: DSBadgeDirection = .right
    var backgroundColor: Color = Color(hex: "FFBC0D")

    private var arrowSystemName: String {
        switch direction {
        case .left:  return "chevron.left"
        case .right: return "chevron.right"
        case .up:    return "chevron.up"
        case .down:  return "chevron.down"
        }
    }

    private var isVertical: Bool {
        direction == .up || direction == .down
    }

    var body: some View {
        Group {
            if isVertical {
                VStack(spacing: 6) { content }
            } else {
                HStack(spacing: 6) { content }
            }
        }
        .padding(8)
        .background(backgroundColor)
        .cornerRadius(8)
    }

    @ViewBuilder
    private var content: some View {
        if direction == .left || direction == .up {
            Image(systemName: arrowSystemName)
                .font(.system(size: 12, weight: .semibold))
                .foregroundColor(Color(hex: "292929"))
        }
        Text(label)
            .font(.custom("Speedee", size: 13))
            .fontWeight(.semibold)
            .foregroundColor(Color(hex: "292929"))
        if direction == .right || direction == .down {
            Image(systemName: arrowSystemName)
                .font(.system(size: 12, weight: .semibold))
                .foregroundColor(Color(hex: "292929"))
        }
    }
}

// Uso
DSBadge(label: "Elemento", direction: .right)
DSBadge(label: "Elemento", direction: .left)
DSBadge(label: "Elemento", direction: .up)
DSBadge(label: "Elemento", direction: .down)
\`\`\`

---

## UIKit

\`\`\`swift
import UIKit

enum DSBadgeDirection {
    case left, right, up, down
}

final class DSBadgeView: UIView {

    private let label: UILabel = {
        let l = UILabel()
        l.font = UIFont(name: "Speedee", size: 13) ?? .systemFont(ofSize: 13, weight: .semibold)
        l.textColor = UIColor(hex: "#292929")
        l.textAlignment = .center
        l.translatesAutoresizingMaskIntoConstraints = false
        return l
    }()

    private let arrowView: UIImageView = {
        let iv = UIImageView()
        iv.tintColor = UIColor(hex: "#292929")
        iv.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            iv.widthAnchor.constraint(equalToConstant: 16),
            iv.heightAnchor.constraint(equalToConstant: 16),
        ])
        return iv
    }()

    private let stack: UIStackView = {
        let s = UIStackView()
        s.spacing = 6
        s.alignment = .center
        s.translatesAutoresizingMaskIntoConstraints = false
        return s
    }()

    init(text: String, direction: DSBadgeDirection, backgroundColor: UIColor = UIColor(hex: "#FFBC0D")) {
        super.init(frame: .zero)
        label.text = text
        self.backgroundColor = backgroundColor

        let iconName: String
        switch direction {
        case .left:  iconName = "chevron.left";  stack.axis = .horizontal
        case .right: iconName = "chevron.right"; stack.axis = .horizontal
        case .up:    iconName = "chevron.up";    stack.axis = .vertical
        case .down:  iconName = "chevron.down";  stack.axis = .vertical
        }
        arrowView.image = UIImage(systemName: iconName, withConfiguration:
            UIImage.SymbolConfiguration(pointSize: 12, weight: .semibold))

        switch direction {
        case .left, .up:
            stack.addArrangedSubview(arrowView)
            stack.addArrangedSubview(label)
        case .right, .down:
            stack.addArrangedSubview(label)
            stack.addArrangedSubview(arrowView)
        }

        addSubview(stack)
        layer.cornerRadius = 8
        NSLayoutConstraint.activate([
            stack.topAnchor.constraint(equalTo: topAnchor, constant: 8),
            stack.leadingAnchor.constraint(equalTo: leadingAnchor, constant: 8),
            stack.trailingAnchor.constraint(equalTo: trailingAnchor, constant: -8),
            stack.bottomAnchor.constraint(equalTo: bottomAnchor, constant: -8),
        ])
    }

    required init?(coder: NSCoder) { fatalError() }
}

// Uso
let badge = DSBadgeView(text: "Elemento", direction: .right)
\`\`\`

---

## Jetpack Compose

\`\`\`kotlin
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.archway.designsystem.tokens.DesignTokens

enum class DSBadgeDirection { LEFT, RIGHT, UP, DOWN }

@Composable
fun DSBadge(
    label: String,
    direction: DSBadgeDirection = DSBadgeDirection.RIGHT,
    backgroundColor: Color = DesignTokens.Color.Gold  // #FFBC0D
) {
    val icon: ImageVector = when (direction) {
        DSBadgeDirection.LEFT  -> Icons.Default.ChevronLeft
        DSBadgeDirection.RIGHT -> Icons.Default.ChevronRight
        DSBadgeDirection.UP    -> Icons.Default.KeyboardArrowUp
        DSBadgeDirection.DOWN  -> Icons.Default.KeyboardArrowDown
    }
    val isVertical = direction == DSBadgeDirection.UP || direction == DSBadgeDirection.DOWN
    val arrowFirst = direction == DSBadgeDirection.LEFT || direction == DSBadgeDirection.UP

    val content: @Composable () -> Unit = {
        if (arrowFirst) {
            Icon(imageVector = icon, contentDescription = null,
                 modifier = Modifier.size(16.dp), tint = DesignTokens.Color.Black)
        }
        Text(text = label, fontSize = 13.sp, fontWeight = FontWeight.SemiBold,
             color = DesignTokens.Color.Black)
        if (!arrowFirst) {
            Icon(imageVector = icon, contentDescription = null,
                 modifier = Modifier.size(16.dp), tint = DesignTokens.Color.Black)
        }
    }

    val modifier = Modifier
        .background(color = backgroundColor, shape = RoundedCornerShape(8.dp))
        .padding(8.dp)

    if (isVertical) {
        Column(modifier = modifier, horizontalAlignment = Alignment.CenterHorizontally,
               verticalArrangement = Arrangement.spacedBy(6.dp)) { content() }
    } else {
        Row(modifier = modifier, verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)) { content() }
    }
}

@Preview
@Composable
fun DSBadgePreview() {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        DSBadge("Elemento", DSBadgeDirection.LEFT)
        DSBadge("Elemento", DSBadgeDirection.RIGHT)
        DSBadge("Elemento", DSBadgeDirection.UP)
        DSBadge("Elemento", DSBadgeDirection.DOWN)
    }
}
\`\`\`

---

## HTML + CSS

\`\`\`html
<!-- Variante derecha (default) -->
<div class="ds-badge ds-badge--right">
  <span class="ds-badge__label">Elemento</span>
  <svg class="ds-badge__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M6 4L10 8L6 12" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
</div>

<!-- Variante izquierda -->
<div class="ds-badge ds-badge--left">
  <svg class="ds-badge__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M10 12L6 8L10 4" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
  <span class="ds-badge__label">Elemento</span>
</div>
\`\`\`

\`\`\`css
.ds-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-8);       /* 8px */
  padding: var(--spacing-8);
  background: var(--color-gold-brand);   /* #FFBC0D */
  border-radius: var(--radius-sm);       /* 8px */
}

.ds-badge--up,
.ds-badge--down {
  flex-direction: column;
}

.ds-badge__label {
  font-family: var(--font-family-base);  /* Speedee */
  font-size: 13px;
  font-weight: 600;
  color: var(--color-black-brand);       /* #292929 */
}
\`\`\`
        `,
      },
    },
  },
};

const ARROWS = {
  left:  `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  right: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  up:    `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 10L8 6L12 10" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  down:  `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 6L8 10L12 6" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function renderBadge({ label, direction, background }) {
  const arrow = ARROWS[direction] || ARROWS.right;
  const isVertical = direction === "up" || direction === "down";
  const bg = background || "#FFBC0D";
  return `
    <div style="padding:32px;background:#fff;display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
      <div style="
        display:inline-flex;
        flex-direction:${isVertical ? "column" : "row"};
        align-items:center;
        justify-content:center;
        gap:6px;padding:8px;
        background:${bg};
        border-radius:8px;
        font-family:'Speedee',sans-serif;
        font-size:13px;font-weight:600;color:#292929;
      ">
        ${direction === "left" || direction === "up" ? arrow : ""}
        <span>${label}</span>
        ${direction === "right" || direction === "down" ? arrow : ""}
      </div>
    </div>
  `;
}

export const ArrowRight = {
  args: { label: "Elemento", direction: "right", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowLeft = {
  args: { label: "Elemento", direction: "left", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowUp = {
  args: { label: "Elemento", direction: "up", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const ArrowDown = {
  args: { label: "Elemento", direction: "down", background: "#FFBC0D" },
  render: (args) => renderBadge(args),
};

export const AllVariants = {
  render: () => `
    <div style="padding:32px;background:#fff;font-family:sans-serif;">
      <h3 style="font-size:14px;font-weight:700;color:#292929;margin:0 0 24px;text-transform:uppercase;letter-spacing:0.05em;">
        Todas las variantes — Fd=variant-*
      </h3>
      <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
        ${["left","right","up","down"].map(dir => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <div style="display:inline-flex;flex-direction:${dir==="up"||dir==="down"?"column":"row"};align-items:center;gap:6px;padding:8px;background:#FFBC0D;border-radius:8px;font-family:sans-serif;font-size:13px;font-weight:600;color:#292929;">
              ${dir === "left" || dir === "up" ? ARROWS[dir] : ""}
              <span>Elemento</span>
              ${dir === "right" || dir === "down" ? ARROWS[dir] : ""}
            </div>
            <span style="font-family:monospace;font-size:10px;color:#757575;">variant-${dir}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `,
};
