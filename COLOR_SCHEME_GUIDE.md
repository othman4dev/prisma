# Shopify Color Scheme Usage Guide

## Understanding Color Schemes

Color schemes in Shopify are defined globally and applied to sections. Here's how to use them:

## Available Color Variables

After defining schemes in `settings_schema.json` and `settings_data.json`, Shopify automatically creates CSS variables:

### Main Variables:

- `--color-background` - Background color (RGB values)
- `--color-foreground` - Text color (RGB values)
- `--color-button` - Button background (RGB values)
- `--color-button-text` - Button text color (RGB values)
- `--color-secondary-button-label` - Secondary button/link color (RGB values)
- `--color-shadow` - Shadow color (RGB values)

### Custom Variables (from our schema):

- `--color-secondary-background` - Secondary background color
- `--color-accent` - Accent/highlight color

## How to Use in Liquid Templates

### Method 1: Using CSS Variables (Recommended)

```liquid
<style>
  .my-element {
    background: rgb(var(--color-background));
    color: rgb(var(--color-foreground));
    border: 1px solid rgba(var(--color-foreground), 0.2);
  }
</style>
```

### Method 2: Direct Scheme Access

```liquid
{%- assign scheme = section.settings.color_scheme -%}
<style>
  .my-element {
    background: {{ scheme.settings.background }};
    color: {{ scheme.settings.text }};
    border: 1px solid {{ scheme.settings.accent }};
  }
</style>
```

### Method 3: Using Shopify's Built-in Classes

```liquid
<div class="color-{{ section.settings.color_scheme }} gradient">
  <!-- Content inherits color scheme -->
</div>
```

## Available Color Schemes

### Scheme 1: Ocean Breeze (Default)

- Background: `#F7F9FA` (Light blue-gray)
- Text: `#2A555D` (Teal)
- Accent: `#D9574F` (Coral red)
- **Use case**: Professional, calm, trustworthy

### Scheme 2: Pure Minimal

- Background: `#FFFFFF` (White)
- Text: `#1A1A1A` (Black)
- Accent: `#FEE600` (Yellow)
- **Use case**: Clean, modern, Apple-like

### Scheme 3: Dark Professional (Dark Theme)

- Background: `#1A1A1A` (Dark gray)
- Text: `#FFFFFF` (White)
- Accent: `#FEE600` (Yellow)
- **Use case**: Dark mode, elegant

### Scheme 4: Midnight Blue (Dark Theme)

- Background: `#0F172A` (Dark blue)
- Text: `#F1F5F9` (Light gray)
- Accent: `#FEE600` (Yellow)
- **Use case**: Premium dark theme

### Scheme 5: Soft Rose

- Background: `#FFF5F5` (Light pink)
- Text: `#991B1B` (Dark red)
- Accent: `#DC2626` (Red)
- **Use case**: Fashion, beauty, feminine

### Scheme 6: Fresh Mint

- Background: `#ECFDF5` (Light mint)
- Text: `#065F46` (Dark green)
- Accent: `#059669` (Green)
- **Use case**: Eco, health, organic

### Scheme 7: Neon Night (Dark Theme)

- Background: `#18181B` (Almost black)
- Text: `#FAFAFA` (White)
- Accent: `#A855F7` (Purple)
- Gradient: Yes
- **Use case**: Tech, gaming, futuristic

### Scheme 8: Golden Hour

- Background: `#FFFBEB` (Cream)
- Text: `#78350F` (Brown)
- Accent: `#F59E0B` (Amber)
- **Use case**: Luxury, vintage, warm

## Section Schema Example

Add this to any section's schema:

```json
{
  "type": "color_scheme",
  "id": "color_scheme",
  "label": "Color scheme",
  "default": "scheme-1"
}
```

## Example Usage in Custom Section

```liquid
{%- style -%}
  #shopify-section-{{ section.id }} {
    background: rgb(var(--color-background));
    color: rgb(var(--color-foreground));
  }

  #shopify-section-{{ section.id }} .accent-element {
    color: {{ section.settings.color_scheme.settings.accent }};
  }

  #shopify-section-{{ section.id }} .button {
    background: rgb(var(--color-button));
    color: rgb(var(--color-button-text));
  }
{%- endstyle -%}

<div class="color-{{ section.settings.color_scheme }} gradient">
  <h2>This inherits the color scheme</h2>
  <p class="accent-element">This uses accent color</p>
  <button class="button">Styled Button</button>
</div>
```

## Why Your Previous Code Didn't Work

❌ **Wrong:**

```liquid
border-bottom: 2px solid {{ settings.text }};
```

✅ **Correct:**

```liquid
border-bottom: 2px solid rgba(var(--color-foreground), 0.2);
```

**Reason**:

- `settings.text` doesn't exist - it's inside color schemes
- You need to use CSS variables that Shopify generates
- For transparency, wrap in `rgba()` with alpha value

## Accessing Scheme Colors in JavaScript

```javascript
// Get computed CSS variable value
const background = getComputedStyle(document.documentElement).getPropertyValue('--color-background');

console.log(`RGB values: ${background}`);
```

## Tips

1. **Always use `rgb()` or `rgba()`** when accessing color variables
2. **Use opacity** with rgba for borders, shadows: `rgba(var(--color-foreground), 0.2)`
3. **Test all schemes** - make sure your design works with light AND dark themes
4. **Use semantic naming** - accent for highlights, secondary-background for cards/sections
5. **Add gradient support** - the `gradient` class enables background gradients if defined

## Common Patterns

### Transparent overlays:

```css
background: rgba(var(--color-background), 0.95);
backdrop-filter: blur(10px);
```

### Borders with opacity:

```css
border: 1px solid rgba(var(--color-foreground), 0.1);
```

### Hover states:

```css
.button:hover {
  background: rgba(var(--color-button), 0.9);
}
```

### Shadows:

```css
box-shadow: 0 4px 12px rgba(var(--color-shadow), 0.2);
```
