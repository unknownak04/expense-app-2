# Design System Strategy: The Financial Sanctuary

## 1. Overview & Creative North Star
This design system is built upon the "Financial Sanctuary" concept. In a world of cluttered, anxiety-inducing fintech apps, we provide a space of calm, precision, and editorial clarity. We move beyond the "template" look by rejecting rigid grids and standard structural lines. 

The aesthetic is characterized by **Tonal Architecture**: using shifts in background value rather than borders to define space. We pair the structural authority of **Manrope** headlines with the functional precision of **Inter** body text. By utilizing intentional asymmetry—such as overlapping card elements and varied horizontal margins—we create a mobile experience that feels more like a premium digital magazine than a ledger.

---

## 2. Color Strategy & Tonal Architecture
The palette is a sophisticated blend of professional blues (`primary: #0040a1`) and slate greys (`secondary: #515f74`). The goal is to create depth without visual noise.

### The "No-Line" Rule
To achieve a high-end feel, **1px solid borders are strictly prohibited** for sectioning. Boundaries must be defined solely through background color shifts or tonal transitions.
- **Example:** A spending category section (`surface_container_low: #f2f4f6`) sitting directly on the main `background: #f7f9fb`.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. We use the surface-container tiers to create nested depth:
- **Level 0 (Base):** `surface` (#f7f9fb)
- **Level 1 (Sections):** `surface_container_low` (#f2f4f6)
- **Level 2 (Interactive Cards):** `surface_container_lowest` (#ffffff)
- **Level 3 (Pop-overs/Modals):** `surface_bright` (#f7f9fb)

### The "Glass & Gradient" Rule
For floating elements, use **Glassmorphism**. Apply `surface_container_lowest` at 80% opacity with a `20px` backdrop blur. 
- **CTAs:** For primary buttons or hero data cards, use a subtle linear gradient from `primary` (#0040a1) to `primary_container` (#0056d2) at a 135-degree angle. This provides a "soul" to the color that flat hex codes cannot achieve.

---

## 3. Typography: The Editorial Voice
We use two typefaces to balance character with readability.

| Role | Token | Font | Size | Intent |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Data** | `display-lg` | Manrope | 3.5rem | High-impact balance displays. |
| **Section Header**| `headline-sm` | Manrope | 1.5rem | Clear, authoritative navigation. |
| **Primary UI** | `title-md` | Inter | 1.125rem | Transaction titles and card headers. |
| **Content** | `body-md` | Inter | 0.875rem | Metadata and descriptions. |
| **Utility** | `label-sm` | Inter | 0.6875rem | Micro-data and chip labels. |

**Editorial Note:** Use `headline-md` for empty states or welcome messages to create a sense of high-end branding. Maintain generous tracking (-2%) on Manrope headers for a tighter, more premium look.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We avoid heavy shadows in favor of ambient light.

- **The Layering Principle:** Place a `surface_container_lowest` card on a `surface_container_low` background. This creates a "soft lift" that is accessible and modern.
- **Ambient Shadows:** For floating action buttons or high-priority cards, use a diffused shadow: 
  - `box-shadow: 0px 12px 32px rgba(25, 28, 30, 0.06);` (using `on_surface` at 6%).
- **The "Ghost Border" Fallback:** If a container requires more definition (e.g., in Dark Mode), use a **Ghost Border**: `outline_variant` (#c3c6d6) at **15% opacity**. Never use 100% opacity.
- **Corner Radii:** Use the `xl` (1.5rem) token for main dashboard cards and `md` (0.75rem) for nested interactive elements (chips, small buttons).

---

## 5. Components

### Cards & Transaction Lists
- **Rule:** Forbid divider lines between list items. 
- **Execution:** Separate transactions using `16px` of vertical white space. Use `surface_container_lowest` for the active card state and `transparent` for the rest, relying on the typography hierarchy to guide the eye.

### Primary Buttons
- **Style:** Use the `primary` gradient. 
- **Corner Radius:** `full` (9999px) for a sleek, modern fintech feel.
- **Sizing:** `headline-sm` for button labels to ensure high-end readability.

### Selection Chips
- **Inactive:** `secondary_container` (#d5e3fc) with `on_secondary_container` text.
- **Active:** `primary` (#0040a1) with `on_primary` text.
- **Shape:** `full` (pill-shaped).

### Sleek Chart Components
- Charts should not have axes or grid lines. Use a single `primary` stroke (2px) for line charts with a subtle `primary_fixed` gradient fill beneath it at 10% opacity. 

### Input Fields
- Avoid the "box" look. Use a `surface_container_low` background with a `none` border. On focus, transition the background to `surface_container_lowest` and add a `2px` "Ghost Border" using the `primary` color at 30% opacity.

---

## 6. Do's and Don'ts

### Do
- **Do** use asymmetrical spacing (e.g., a 24px left margin and 16px right margin for specific cards) to create an editorial feel.
- **Do** use `tertiary` (#004c6e) for subtle color-coding of "Savings" or "Investments" tags.
- **Do** prioritize "breathing room." If a screen feels crowded, increase the vertical spacing before you decrease the font size.

### Don't
- **Don't** use pure black (#000000). Use `on_surface` (#191c1e) for text to maintain a premium slate-tonality.
- **Don't** use standard Material Design dividers. If you must separate content, use a 4px tall `surface_container_highest` bar with a 50% width to imply a break without cutting the screen in half.
- **Don't** use harsh shadows. If the shadow is clearly visible as a "shape," it is too dark. It should feel like a natural light source is above the device.