// stories/components/Header.stories.js
// Archway Design System — Header Component
// Figma: [Archway] Foundations Library → Utilities → Header (node 2038:25735)

export default {
  title: "Components/Header",
  tags: ["autodocs"],
  argTypes: {
    title:      { control: "text", description: "Título principal (ds::header::title)" },
    copy:       { control: "text", description: "Subtítulo (ds::header::copy)" },
    background: {
      control: { type: "select" },
      options: ["#F9F9F9", "#FFFFFF", "#FFBC0D", "#292929"],
      description: "Color de fondo",
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
# Header

Componente de cabecera del Archway Design System.

**Figma:** \`[Archway] Foundations Library → Utilities → Header\`

| Propiedad     | Token                      | Valor                              |
|---------------|----------------------------|------------------------------------|
| Title font    | --font-size-headline-xl    | 68px / Bold / Speedee              |
| Copy font     | --font-size-headline-02    | 24px / Regular / Speedee           |
| Background    | --color-surface            | #F9F9F9                            |
| Border radius | --radius-xl                | 32px 32px 0px 0px                  |
| Elevation     | --shadow-bordered-down     | 0px 8px 16px rgba(41,41,41,0.16)   |
| Gap           | --spacing-32               | 32px                               |

---

## SwiftUI

\`\`\`swift
import SwiftUI

struct DSHeader: View {
    let title: String
    let copy: String
    var backgroundColor: Color = Color(hex: "F9F9F9")

    var body: some View {
        VStack(alignment: .leading, spacing: 32) {
            Text(title)
                .font(.custom("Speedee", size: 68))
                .fontWeight(.bold)
                .foregroundColor(Color(hex: "292929"))
                .frame(maxWidth: .infinity, alignment: .leading)
            Text(copy)
                .font(.custom("Speedee", size: 24))
                .foregroundColor(Color(hex: "292929"))
                .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(.top, 96)
        .padding(.horizontal, 64)
        .padding(.bottom, 56)
        .background(backgroundColor)
        .clipShape(.rect(topLeadingRadius: 32, topTrailingRadius: 32))
        .shadow(color: Color(red: 0.16, green: 0.16, blue: 0.16).opacity(0.16),
                radius: 8, x: 0, y: 8)
    }
}
\`\`\`

---

## UIKit

\`\`\`swift
import UIKit

final class DSHeaderView: UIView {

    private let titleLabel: UILabel = {
        let label = UILabel()
        label.font = UIFont(name: "Speedee", size: 68) ?? .boldSystemFont(ofSize: 68)
        label.textColor = UIColor(hex: "#292929")
        label.numberOfLines = 0
        label.translatesAutoresizingMaskIntoConstraints = false
        return label
    }()

    private let copyLabel: UILabel = {
        let label = UILabel()
        label.font = UIFont(name: "Speedee", size: 24) ?? .systemFont(ofSize: 24)
        label.textColor = UIColor(hex: "#292929")
        label.numberOfLines = 0
        label.translatesAutoresizingMaskIntoConstraints = false
        return label
    }()

    private let stackView: UIStackView = {
        let stack = UIStackView()
        stack.axis = .vertical
        stack.spacing = 32
        stack.translatesAutoresizingMaskIntoConstraints = false
        return stack
    }()

    init(title: String, copy: String, backgroundColor: UIColor = UIColor(hex: "#F9F9F9")) {
        super.init(frame: .zero)
        titleLabel.text = title
        copyLabel.text = copy
        self.backgroundColor = backgroundColor
        setupView()
    }

    required init?(coder: NSCoder) { fatalError() }

    private func setupView() {
        layer.maskedCorners = [.layerMinXMinYCorner, .layerMaxXMinYCorner]
        layer.cornerRadius = 32
        layer.shadowColor = UIColor(hex: "#292929").cgColor
        layer.shadowOpacity = 0.16
        layer.shadowRadius = 8
        layer.shadowOffset = CGSize(width: 0, height: 8)
        stackView.addArrangedSubview(titleLabel)
        stackView.addArrangedSubview(copyLabel)
        addSubview(stackView)
        NSLayoutConstraint.activate([
            stackView.topAnchor.constraint(equalTo: topAnchor, constant: 96),
            stackView.leadingAnchor.constraint(equalTo: leadingAnchor, constant: 64),
            stackView.trailingAnchor.constraint(equalTo: trailingAnchor, constant: -64),
            stackView.bottomAnchor.constraint(equalTo: bottomAnchor, constant: -56),
        ])
    }
}
\`\`\`

---

## Jetpack Compose

\`\`\`kotlin
@Composable
fun DSHeader(
    title: String,
    copy: String,
    backgroundColor: Color = DesignTokens.Color.Surface
) {
    val shape = RoundedCornerShape(topStart = 32.dp, topEnd = 32.dp)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .shadow(elevation = 8.dp, shape = shape,
                    ambientColor = Color(0xFF292929).copy(alpha = 0.16f),
                    spotColor = Color(0xFF292929).copy(alpha = 0.16f))
            .background(color = backgroundColor, shape = shape)
            .padding(top = 96.dp, start = 64.dp, end = 64.dp, bottom = 56.dp),
        verticalArrangement = Arrangement.spacedBy(32.dp)
    ) {
        Text(text = title, fontSize = 68.sp, fontWeight = FontWeight.Bold,
             color = DesignTokens.Color.Black, lineHeight = (68 * 1.176f).sp)
        Text(text = copy, fontSize = 24.sp, fontWeight = FontWeight.Normal,
             color = DesignTokens.Color.Black, lineHeight = (24 * 1.333f).sp)
    }
}
\`\`\`

---

## HTML + CSS

\`\`\`html
<div class="ds-header">
  <h1 class="ds-header__title">Lorem ipsum dolor sit</h1>
  <p class="ds-header__copy">Lorem ipsum dolor sit amet consectetur.</p>
</div>
\`\`\`

\`\`\`css
.ds-header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-32);
  padding: 96px 64px 56px;
  background: var(--color-surface);
  border-radius: 32px 32px 0 0;
  box-shadow: var(--shadow-bordered-down);
}
.ds-header__title {
  font-family: var(--font-family-base);
  font-size: 68px;
  font-weight: var(--font-weight-bold);
  line-height: 1.176;
  color: var(--color-text-primary);
  margin: 0;
}
.ds-header__copy {
  font-family: var(--font-family-base);
  font-size: var(--font-size-headline-02);
  font-weight: var(--font-weight-regular);
  line-height: 1.333;
  color: var(--color-text-primary);
  margin: 0;
}
\`\`\`
        `,
      },
    },
  },
};

function renderHeader({ title, copy, background }) {
  const isDark    = background === "#292929";
  const textColor = isDark ? "#FFFFFF" : "#292929";
  const subColor  = isDark ? "#DBDBDB" : "#292929";
  return `
    <div style="
      font-family: 'Speedee', sans-serif;
      background: ${background || "#F9F9F9"};
      padding: 96px 64px 56px;
      border-radius: 32px 32px 0px 0px;
      box-shadow: 0px 8px 16px 0px rgba(41,41,41,0.16);
      display: flex;
      flex-direction: column;
      gap: 32px;
      max-width: 1200px;
    ">
      <div style="font-size:48px;font-weight:700;line-height:1.176;color:${textColor};">${title}</div>
      <div style="font-size:24px;font-weight:400;line-height:1.333;color:${subColor};max-width:800px;">${copy}</div>
    </div>
  `;
}

export const Default = {
  args: {
    title: "Lorem ipsum dolor sit",
    copy: "Lorem ipsum dolor sit amet consectetur. Pretium lobortis sagittis sit sit orci blandit.",
    background: "#F9F9F9",
  },
  render: (args) => renderHeader(args),
};

export const GoldBackground = {
  args: {
    title: "Archway Design System",
    copy: "Foundations Library — Colores, Tipografía, Espaciado y más.",
    background: "#FFBC0D",
  },
  render: (args) => renderHeader(args),
};

export const DarkBackground = {
  args: {
    title: "Dark Header",
    copy: "Versión oscura del componente Header.",
    background: "#292929",
  },
  render: (args) => renderHeader(args),
};
