# Design System Specification: The Luminal Intelligence Framework

## 1. Overview & Creative North Star
**Creative North Star: "The Synthetic Sentinel"**

This design system moves beyond standard "SaaS Dark Mode" to create a high-fidelity, cinematic environment. It is designed to feel like a high-end surveillance or forensic interface—precise, authoritative, yet ethereal. We achieve this by rejecting rigid, boxy layouts in favor of **Atmospheric Depth**.

The system breaks the "template" look through:
*   **Intentional Asymmetry:** Utilizing wide gutters and offset headers to guide the eye across a non-linear path.
*   **Luminous Transitions:** Instead of hard state changes, elements "pulse" or "glow" into existence.
*   **The Editorial Void:** Using the `#000000` (surface-container-lowest) background not just as a color, but as an expansive stage where information is spotlighted through glass and light.

---

## 2. Colors & Atmospheric Surface Logic

### The "No-Line" Rule
Traditional 1px borders are strictly prohibited for sectioning. Structural definition must be achieved through **Tonal Shifting**. A section is defined by moving from `surface` (#0e0e0e) to `surface-container-low` (#131313). This creates a sophisticated, "molded" look rather than a "sketched" look.

### Surface Hierarchy & Nesting
Treat the UI as a series of optical layers.
*   **Base:** `surface-container-lowest` (#000000) for the deepest background.
*   **Primary Sectioning:** `surface` (#0e0e0e) or `surface-container` (#191919).
*   **Interactive Components:** `surface-container-high` (#1f1f1f) or `highest` (#262626).
*   **The Nesting Principle:** Always place a "High" container inside a "Low" section. This creates a natural physical lift that mimics a polished obsidian surface.

### The "Glass & Gradient" Rule
To capture the futuristic detection aesthetic, use Glassmorphism for all floating overlays (Modals, Popovers, Tooltips).
*   **Formula:** `surface-variant` (#262626) at 40% opacity + 20px Backdrop Blur.
*   **Signature Textures:** Main CTAs should never be flat. Apply a linear gradient from `primary` (#94aaff) to `secondary` (#cb7bff) at a 135-degree angle to simulate light refracting through a lens.

---

## 3. Typography: The Forensic Scale

We utilize two distinct typefaces to balance technical precision with high-end editorial flair.

*   **Display & Headlines (Space Grotesk):** This is our "Technical Signature." Its geometric quirks suggest machine-learning precision. Use `display-lg` for hero impact, ensuring tight letter spacing (-0.02em) to maintain a premium feel.
*   **Body & Labels (Inter):** Our "Functional Core." Inter provides the clinical clarity required for forensic data. 
    *   **Hierarchy Tip:** Use `label-md` in uppercase with 0.1em letter spacing for metadata and "Detection Tags" to give them an institutional, high-security aesthetic.

---

## 4. Elevation & Depth: Tonal Layering

### The Layering Principle
Depth is communicated through brightness, not shadow. The more important an element, the lighter its surface token (e.g., an active card uses `surface-bright` #2c2c2c, while the background stays at `surface-dim` #0e0e0e).

### Ambient Glows (Shadows)
When an element must "float," use a **Chromo-Shadow** instead of a grey drop shadow.
*   **Logic:** Use a 20px–40px blur with `primary-dim` (#3367ff) at 8-12% opacity. This makes the component look like it is emitting light onto the black surface beneath it.

### The "Ghost Border" Fallback
If a boundary is required for accessibility, use the **Ghost Border**: `outline-variant` (#484848) at 15% opacity. It should be felt, not seen.

---

## 5. Components

### Buttons: The Kinetic Trigger
*   **Primary:** Gradient (Primary to Secondary) with a 2px outer glow of `primary-fixed-dim`. 
*   **Secondary:** Glassmorphic fill (10% white) with a `Ghost Border`.
*   **Interaction:** On hover, increase the `backdrop-blur` and scale the element by 2% (1.02) for a responsive, tactile feel.

### Detection Cards
*   **Forbidden:** Divider lines between header and body.
*   **Structure:** Use `surface-container-low` for the card base. Use `surface-container-highest` for the "Scan Header" area within the card. Use `body-sm` for technical timestamps.

### Input Fields: The Data Port
*   **Style:** Minimalist underline using `outline-variant` at 30% opacity. 
*   **Active State:** The underline transitions to a 2px `primary` stroke with a subtle `primary-dim` glow.

### Forensic Tooltips
*   **Style:** `surface-bright` background, 80% opacity, no border. Use `label-sm` for content.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme whitespace. Large gaps of `#000000` make the glowing components feel more precious and intentional.
*   **Do** use "Motion Blur" transitions (0.4s ease-out) for any appearing data visualizations.
*   **Do** use `tertiary` (#81ecff) sparingly for "Positive Match" or "Success" states to contrast against the deep purples.

### Don't
*   **Don't** use pure white (#ffffff) for long-form body text; use `on-surface-variant` (#ababab) to reduce eye strain and maintain the dark aesthetic.
*   **Don't** use standard "Rounded" corners. Stick to the `md` (0.375rem) or `lg` (0.5rem) scale to keep the silhouette sleek and architectural.
*   **Don't** use 100% opaque borders. They break the illusion of light and depth this system is built upon.