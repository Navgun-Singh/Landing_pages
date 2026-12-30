## Design System Tokens for Zudio Website

### Layer 1: Primitive Tokens

**Colors:**
- Primary brand color: Deep navy/trust blue (Tata Group association) - #1A1F5F
- Secondary accent: Warm coral/orange - #FF6B6B (energy, fashion)
- Background: Pure white - #FFFFFF
- Surface: Off-white - #F8F9FA
- Text: Dark charcoal - #2D3436
- Muted text: Gray - #67727D
- Borders: Light gray - #DEE2E6

**Typography:**
- Body size: 16px (clamp-based)
- Heading scales: fluid with clamp()

**Spacing:**
- --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px; --space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px; --space-28: 112px; --space-32: 128px

**Radius:**
- --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-xl: 24px; --radius-full: 999px

**Shadows:**
- --shadow-sm: 0 2px 4px rgba(0,0,0,0.05);
- --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
- --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);

**Breakpoints:**
- Mobile: 320px - 480px
- Tablet: 481px - 768px
- Desktop: 769px - 1200px
- Wide: 1201px+

### Layer 2: Semantic Tokens

**Background:**
- --background-primary: #FFFFFF
- --background-secondary: #F8F9FA
- --background-accent: #FF6B6B

**Surface:**
- --surface-card: #FFFFFF
- --surface-elevated: #FFFFFF
- --surface-nav: rgba(255,255,255,0.9)

**Text:**
- --text-primary: #2D3436
- --text-secondary: #67727D
- --text-muted: #8D99A7

**Borders:**
- --border-subtle: rgba(0,0,0,0.08)
- --border-medium: rgba(0,0,0,0.14)
- --border-strong: rgba(0,0,0,0.24)

**Primary:** --color-primary: #1A1F5F (Tata blue)
**Secondary:** --color-secondary: #FF6B6B (fashion coral)

### Layer 3: Component Tokens

**Buttons:**
- --btn-primary-bg: var(--color-primary)
- --btn-primary-text: #FFFFFF
- --btn-primary-hover: #161a4a
- --btn-secondary-bg: var(--color-secondary)
- --btn-secondary-text: #FFFFFF
- --btn-secondary-hover: #ff5a5a

**Cards:**
- --card-padding: var(--space-5) 28px (using design system spacing)
- --card-radius: var(--radius-md)
- --card-shadow: var(--shadow-sm)

**Navigation:**
- --nav-height: 80px
- --nav-link-font-size: 14px
- --nav-link-color: var(--text-secondary)
- --nav-link-hover-color: var(--color-primary)

**Sections:**
- --section-desktop: 104px; --section-tablet: 76px; --section-mobile: 56px
- --grid-gap: 24px

### Visual Composition

**Primary Color Palette:**
- Navy: #1A1F5F (brand trust, Tata association)
- Coral: #FF6B6B (energy, fashion vitality)
- White: #FFFFFF (clean, spacious)
- Gray: #67727D (muted, secondary)

**Typography Pairing:**
- Heading: "Merriweather" or similar editorial serif for sophistication
- Body: "Lato" or system sans-serif for readability
- Accent: "Montserrat" for headings/navigation

**Layout Principles:**
- Editorial grid with asymmetric variation
- Strong visual hierarchy
- Intentional whitespace
- Consistent component styling
- Fluid, responsive composition