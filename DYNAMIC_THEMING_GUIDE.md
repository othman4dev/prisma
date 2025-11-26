# Dynamic Theming Guide

## Overview

All custom sections now use **100% dynamic color schemes** from your theme settings. No more hardcoded colors! 🎨

## What Changed

### 1. Color Schemes Enhanced (settings_data.json)

Updated all 8 color schemes with better designs:

#### **Scheme 1: Ocean Breeze** (Original - Unchanged)

- Background: `#F7F9FA` (Light Blue-Gray)
- Text: `#2A555D` (Teal)
- Accent: `#D9574F` (Coral)
- Use case: Clean, professional e-commerce

#### **Scheme 2: Clean Minimal**

- Background: `#FFFFFF` (Pure White)
- Text: `#1A1A1A` (Almost Black)
- Accent: `#3B82F6` (Bright Blue)
- Use case: Modern, minimalist design

#### **Scheme 3: Dark Elegant** ⚫ DARK THEME

- Background: `#0A0A0A` with gradient to `#1A1A1A`
- Text: `#F5F5F5` (Off-White)
- Accent: `#FBBF24` (Amber Gold)
- Use case: Luxury, premium products

#### **Scheme 4: Midnight Blue** ⚫ DARK THEME

- Background: `#0F172A` with gradient to `#1E293B` (Navy)
- Text: `#F1F5F9` (Cool White)
- Accent: `#60A5FA` (Sky Blue)
- Use case: Tech, professional services

#### **Scheme 5: Rose Blush**

- Background: `#FFF1F2` (Very Light Pink)
- Text: `#881337` (Deep Rose)
- Accent: `#F43F5E` (Hot Pink)
- Use case: Fashion, beauty, lifestyle

#### **Scheme 6: Fresh Green**

- Background: `#ECFDF5` (Mint Cream)
- Text: `#064E3B` (Dark Green)
- Accent: `#10B981` (Emerald)
- Use case: Health, organic, eco-friendly

#### **Scheme 7: Purple Night** ⚫ DARK THEME

- Background: `#18181B` with gradient to `#3F3F46` (Charcoal)
- Text: `#FAFAFA` (Bright White)
- Accent: `#C084FC` (Light Purple)
- Use case: Creative, artistic, entertainment

#### **Scheme 8: Warm Amber**

- Background: `#FFFBEB` (Cream)
- Text: `#78350F` (Brown)
- Accent: `#FBBF24` (Golden)
- Use case: Food, handmade, vintage

### 2. CSS Files Updated

All these files now use **dynamic CSS variables**:

✅ **minimal-footer.css** - Footer section
✅ **minimal-collections.css** - Collections grid
✅ **introduction.css** - Store introduction
✅ **featured-products.css** - Product showcase
✅ **high-fashion-collage.css** - Media collage
✅ **hero-slider.css** - Hero banner slider
✅ **component-list-menu.css** - Navigation menu

### 3. Dynamic Variables Used

#### Color Variables:

- `rgb(var(--color-background))` - Main background color
- `rgb(var(--color-foreground))` - Main text color
- `rgb(var(--color-accent))` - Accent/highlight color
- `rgb(var(--color-secondary-background))` - Secondary backgrounds
- `rgb(var(--color-button))` - Button background
- `rgb(var(--color-button-label))` - Button text
- `rgba(var(--color-foreground), 0.7)` - Transparent variations

#### Font Variables:

- `var(--font-heading-family)` - For headings
- `var(--font-body-family)` - For body text

### 4. What Was Removed

❌ Static colors like:

- `#2A555D` (teal)
- `#4D7174` (gray-teal)
- `#D9574F` (coral)
- `#F7F9FA` (light blue)
- `#fff` (white)
- `#000` (black)

❌ Static fonts like:

- `'Montserrat', sans-serif`
- `'Space Grotesk', sans-serif`

## How to Use

### Applying Color Schemes

1. **In Shopify Admin:**

   - Go to Online Store → Themes → Customize
   - Click any section
   - Look for "Color scheme" dropdown
   - Select from 8 available schemes

2. **In Section Files:**

   ```liquid
   {% schema %}
   {
     "name": "My Section",
     "settings": [
       {
         "type": "color_scheme",
         "id": "color_scheme",
         "label": "Color scheme",
         "default": "scheme-1"
       }
     ]
   }
   {% endschema %}
   ```

3. **Accessing Colors in Liquid:**

   ```liquid
   <!-- Direct access -->
   {{ section.settings.color_scheme.settings.accent }}

   <!-- CSS class -->
   <div class="color-{{ section.settings.color_scheme }}">
     Content here
   </div>
   ```

### CSS Best Practices

✅ **DO:**

```css
.my-element {
  background: rgb(var(--color-background));
  color: rgb(var(--color-foreground));
  border: 1px solid rgb(var(--color-accent));
}
```

✅ **DO - with transparency:**

```css
.my-element {
  background: rgba(var(--color-foreground), 0.1);
  color: rgba(var(--color-foreground), 0.7);
}
```

❌ **DON'T:**

```css
.my-element {
  background: #2a555d; /* ❌ Static color */
  color: #fff; /* ❌ Won't adapt to themes */
}
```

## Testing Different Themes

1. Open theme customizer
2. Navigate to any page with custom sections
3. Change the "Color scheme" in section settings
4. Watch everything adapt dynamically!

## Dark Theme Support

Three dark themes are available:

- **Scheme 3**: Dark Elegant (Black with Amber)
- **Scheme 4**: Midnight Blue (Navy with Sky Blue)
- **Scheme 7**: Purple Night (Charcoal with Purple)

These automatically:

- Invert colors (light text on dark background)
- Adjust shadows and borders
- Maintain proper contrast ratios
- Work with all custom sections

## Benefits

✨ **Consistency**: All sections use the same color system
✨ **Flexibility**: Switch themes without touching code
✨ **Maintainability**: Update colors in one place
✨ **Accessibility**: Proper contrast ratios built-in
✨ **Brand Control**: Easy to match your brand colors

## Adding New Color Schemes

1. Go to `config/settings_data.json`
2. Add a new scheme under `color_schemes`:

```json
"scheme-9": {
  "settings": {
    "background": "#YOUR_BG",
    "background_gradient": "",
    "text": "#YOUR_TEXT",
    "button": "#YOUR_BUTTON",
    "button_label": "#YOUR_BUTTON_TEXT",
    "secondary_button_label": "#YOUR_SECONDARY",
    "shadow": "#YOUR_SHADOW",
    "secondary_background": "#YOUR_SECONDARY_BG",
    "accent": "#YOUR_ACCENT"
  }
}
```

## Troubleshooting

**Colors not updating?**

- Clear browser cache
- Check if section has `color_scheme` setting
- Verify CSS uses `var(--color-*)` format

**Dark themes too dark?**

- Adjust `secondary_background` for more contrast
- Tweak `accent` color for better highlights

**Fonts not changing?**

- Check theme settings for font selections
- Ensure CSS uses `var(--font-*-family)`

---

**Last Updated**: November 23, 2025
**Maintained By**: Your Development Team
