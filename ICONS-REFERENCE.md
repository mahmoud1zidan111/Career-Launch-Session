# Icons Reference - Material Symbols Outlined

## All Icons Used in Career Launch

### Hero Section

- **work** — Displayed in hero visual card

### Benefits Section

- **article** — CV Review card icon
- **link** — LinkedIn Optimization card icon
- **question_answer** — Interview Preparation card icon

### How to Book Section

- **send** — Send WhatsApp message step
- **schedule** — Confirm schedule step
- **video_call** — Attend online session step

### FAQ Section

- **expand_more** — Accordion expand indicator
- **expand_less** — Accordion collapse indicator

## Implementation

All icons use **Material Symbols Outlined** from Google Fonts:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@48,400,0,0"
  rel="stylesheet"
/>
```

## Icon Rendering

Icons are rendered as inline elements with proper styling:

```html
<span class="material-symbols-outlined">icon_name</span>
```

## Icon CSS Properties

- Font family: Material Symbols Outlined
- Size variations: 24px (cards, buttons), 48px (hero)
- Color: Primary (#1E3A8A) or Secondary (#14B8A6)
- Fill: 0 (outlined style)
- Weight: 400 (normal)
- Grade: 0 (default)
- Optical size: 48px (default)

## Icon Sizes in Context

1. **Hero visual tag**: 24px (`.visual-tag`)
2. **Benefit cards**: 24px (`.icon-box`)
3. **Step cards**: 24px (`.icon-box`)
4. **FAQ accordion**: 24px (summary::after)

All sizes are maintained via CSS class styling:

```css
.material-symbols-outlined {
  font-variation-settings:
    "FILL" 0,
    "wght" 400,
    "GRAD" 0,
    "opsz" 48;
}
```

## Browser Compatibility

Material Symbols Outlined is supported in all modern browsers:

- Chrome/Edge ✓
- Firefox ✓
- Safari ✓
- Mobile browsers ✓

## Notes

- No external icon files needed (font-based approach)
- Responsive across all screen sizes
- RTL support built-in
- Accessibility: Icons paired with descriptive text, no standalone icon buttons
