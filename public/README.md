# Public Assets

This folder contains static assets for the Next.js application.

## Structure

```
public/
├── images/           # Campaign and UI images
│   ├── campaigns/    # Campaign-specific images
│   ├── icons/        # App icons and logos
│   └── ui/          # UI elements and backgrounds
├── favicon.ico      # Site favicon
└── README.md        # This file
```

## Usage

### In Components
```jsx
// Reference images from the public folder
<img src="/images/campaigns/hero.jpg" alt="Campaign" />
<img src="/images/icons/logo.svg" alt="Logo" />
```

### In CSS
```css
.hero {
  background-image: url('/images/ui/hero-bg.jpg');
}
```

## Image Guidelines

### Campaign Images
- **Size**: 800x600px (3:2 aspect ratio)
- **Format**: JPG or WebP
- **Quality**: High quality, well-lit
- **Naming**: `campaign-[id]-[name].jpg`

### Icons
- **Size**: 24x24px, 32x32px, 48x48px
- **Format**: SVG preferred, PNG fallback
- **Style**: Consistent with design system

### UI Images
- **Size**: Various (responsive)
- **Format**: JPG for photos, SVG for graphics
- **Optimization**: Compress for web

## Next.js Image Optimization

For better performance, use the Next.js Image component:

```jsx
import Image from 'next/image'

<Image
  src="/images/campaigns/hero.jpg"
  alt="Campaign image"
  width={800}
  height={600}
  className="rounded-lg"
/>
```

## File Naming Convention

- Use kebab-case: `hero-background.jpg`
- Include size if multiple variants: `logo-24.svg`, `logo-48.svg`
- Be descriptive: `emergency-relief-gaza.jpg`
