# 🎨 Emerald & Amber Gold Light UI Design Specification

## 1. Design Vision & Philosophy
The **AetherSwap** interface is built on modern minimalist light design principles using a distinct **Emerald Green (`#059669`) & Amber Gold (`#D97706`)** color system. 

- **Pure Light Backgrounds**: Off-white stone base (`#FAFAF9`) with pure white card surfaces (`#FFFFFF`) and 1px clean borders (`#E7E5E4`).
- **High-Contrast Typography**: Slate black titles (`#1C1917`) paired with crisp Stone secondary typography.
- **DeFi Accent Palette**: Emerald green for primary actions, swaps, and TVL gains; Amber gold for protocol fees, constant product math highlights, and APR badges.

---

## 2. Color Tokens

| Token Name | Hex Code | Purpose |
| :--- | :--- | :--- |
| `--bg-main` | `#FAFAF9` | Warm Stone 50 light application background |
| `--bg-card` | `#FFFFFF` | Container cards, modal contents, inputs |
| `--bg-subtle` | `#F5F5F4` | Tab background, hover states, input containers |
| `--border-color` | `#E7E5E4` | Clean 1px border dividers |
| `--border-hover` | `#D6D3D1` | Interactive hover state border |
| `--text-primary` | `#1C1917` | Primary headings, titles, active text |
| `--text-secondary` | `#57534E` | Body paragraphs, key labels |
| `--text-muted` | `#A8A29E` | Subtitles, block numbers, timestamps |
| `--primary-brand` | `#059669` | Primary Emerald CTA buttons, swap highlights |
| `--primary-brand-hover` | `#047857` | Hover state for primary buttons |
| `--primary-brand-light` | `#D1FAE5` | Soft green pill tags and LP share badges |
| `--accent-gold` | `#D97706` | Amber Gold 600 protocol fee badges & LP yield |
| `--accent-gold-light` | `#FEF3C7` | Soft gold highlight background |

---

## 3. Component Design Guidelines

1. **Header**: Brand logo + Segmented navigation tabs (Swap, Pools, Analytics, Contract) + Wallet address & slippage settings.
2. **Swap Box**: Rounded 16px container with token input panels, max balance shortcut button, live price impact calculation, and animated swap direction toggle.
3. **Liquidity Pools**: Overview table with TVL, 24h Volume, APR, and tabbed Add/Remove liquidity forms.
4. **Analytics**: 4-card metric overview + custom lightweight SVG hourly volume chart + top trading pairs table.
5. **Solidity Code Viewer**: Interactive code box displaying `CPAMM.sol` with SWC security tags.
