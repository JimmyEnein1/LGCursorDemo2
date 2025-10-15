# Design Guide - Crowdfunding Platform

## 🎨 Design System Implementation

This platform strictly follows the LaunchGood design guidelines with Plus Jakarta Sans typography and a green-focused color palette.

---

## Color Palette

### Primary Colors
```css
Primary Green:     #00B67A  /* Main CTAs, progress bars, links */
Primary Dark:      #008F5E  /* Hover states */
```

### Gradients
```css
Hero Gradient:     #C6EBCB → #61D293  /* Hero sections */
```

### Neutral Colors
```css
Background:        #F9F9F9  /* Page background */
Surface:           #FFFFFF  /* Cards, panels */
Text:              #1A1A1A  /* Body text */
Muted Text:        #4B5563  /* Secondary text */
Divider:           #E5E7EB  /* Lines, borders */
```

### Accent Colors
```css
Accent Pink:       #F5E6F2  /* Soft backgrounds */
Accent Purple:     #EAE4F7  /* Soft backgrounds */
Error:             #E35D6A  /* Error states */
```

---

## Typography Scale

### Font Family
**Plus Jakarta Sans** - Modern, professional, highly readable

### Headings (Weight: 700 Bold)

| Element | Desktop | Mobile | Line Height | Usage |
|---------|---------|--------|-------------|-------|
| H1 | 48px | 36px | 56px/44px | Page titles |
| H2 | 36px | 30px | 44px/36px | Section titles |
| H3 | 30px | 22px | 36px/30px | Card titles |
| H4 | 24px | 20px | 28px/24px | Subsections |
| H5 | 20px | 18px | 24px/24px | Small headings |
| H6 | 16px | 16px | 24px/24px | Labels |

### Body Text (Weight: 400 Regular)

| Type | Size | Line Height | Usage |
|------|------|-------------|-------|
| Large | 18px | 28px | Hero descriptions, important text |
| Base | 16px | 24px | Body copy, paragraphs |
| Small | 14px | 20px | Secondary information |
| Extra Small | 12px | 16px | Metadata, captions |

### UI Text
- **Buttons**: Weight 600 (SemiBold), UPPERCASE, 0.5px letter spacing
- **Metadata**: Weight 500 (Medium), 12-14px

---

## Layout System

### Container
- **Max Width**: 1200px
- **Desktop Padding**: 32px
- **Mobile Padding**: 16px

### Spacing Scale (8px base)
```
XS:  4px   - Tight spacing
S:   8px   - Small gaps
M:   16px  - Standard spacing
L:   24px  - Card padding
XL:  32px  - Section spacing
XXL: 64px  - Large sections
```

### Grid System
- **12 Column Grid**
- **Gutters**: 24px
- **Responsive**: 3 cols → 2 cols → 1 col

---

## Component Specifications

### Buttons

#### Primary Button
```css
Background: #00B67A
Color: White
Border Radius: 24px (pill shape)
Padding: 12px 16px
Font Weight: 600 (SemiBold)
Text Transform: UPPERCASE
Letter Spacing: 0.5px
Min Height: 44px (accessibility)
Hover: #008F5E
```

#### Secondary Button
```css
Background: White
Color: #00B67A
Border: 1px solid #00B67A
Border Radius: 24px
Padding: 12px 16px
Font Weight: 600
Text Transform: UPPERCASE
Hover: Light gray background
```

### Cards
```css
Background: White
Border Radius: 16px
Padding: 24px
Shadow: 0 2px 4px rgba(0,0,0,0.1)
Hover: 0 4px 8px rgba(0,0,0,0.08)
```

### Progress Bars
```css
Height: 6px
Background: #E5E7EB (track)
Fill: #00B67A (progress)
Border Radius: 3px
Transition: 0.3s ease
```

### Navigation
```css
Height: 72px
Background: White
Shadow: Subtle
Position: Sticky top
Z-Index: 50
```

---

## Page Layouts

### Home Page Structure
```
┌─────────────────────────────────────┐
│         Navigation (72px)            │
├─────────────────────────────────────┤
│                                      │
│      Hero with Gradient (20-32%)    │
│   • H1 Title                         │
│   • Subtitle                         │
│   • Primary CTA                      │
│                                      │
├─────────────────────────────────────┤
│      Search Bar (Sticky)             │
├─────────────────────────────────────┤
│      Stats Strip (Purple BG)         │
│   • 4 Columns                        │
├─────────────────────────────────────┤
│                                      │
│      Carousel: Trending              │
│   • Horizontal scroll                │
│   • 6 campaigns                      │
│                                      │
├─────────────────────────────────────┤
│      Carousel: Spotlight             │
├─────────────────────────────────────┤
│      Carousel: Curated               │
├─────────────────────────────────────┤
│      CTA Section (Pink BG)           │
├─────────────────────────────────────┤
│         Footer                       │
└─────────────────────────────────────┘
```

### Campaign List Structure
```
┌─────────────────────────────────────┐
│         Navigation                   │
├─────────────────────────────────────┤
│      Page Header                     │
│   • H1 + Description                 │
├─────────────────────────────────────┤
│      Filter Panel (Card)             │
│   • Category | Country | Sort        │
│   • Zakat Toggle                     │
│   • Active Filters Display           │
├─────────────────────────────────────┤
│      Results Count                   │
├─────────────────────────────────────┤
│                                      │
│      Campaign Grid                   │
│   • 3 columns (desktop)              │
│   • 2 columns (tablet)               │
│   • 1 column (mobile)                │
│   • 9 items per page                 │
│                                      │
├─────────────────────────────────────┤
│      Pagination Controls             │
├─────────────────────────────────────┤
│         Footer                       │
└─────────────────────────────────────┘
```

### Campaign Detail Structure
```
┌─────────────────────────────────────────────────┐
│         Navigation                               │
├─────────────────────────────────────────────────┤
│      Breadcrumb                                  │
├──────────────────────────────┬──────────────────┤
│                              │                  │
│   Left Column (2/3)          │  Right (1/3)     │
│                              │  STICKY PANEL    │
│   • Campaign Image           │                  │
│   • Title & Meta             │  • Raised $      │
│   • Organizer Info           │  • Progress Bar  │
│   • Tabs:                    │  • Backers       │
│     - Story                  │  • Days Left     │
│     - Updates                │                  │
│     - Comments               │  • Preset $      │
│                              │  • Custom $      │
│   • Rich Content             │  • Donate CTA    │
│                              │  • Share         │
│                              │                  │
└──────────────────────────────┴──────────────────┘
```

---

## Campaign Card Anatomy

```
┌────────────────────────────┐
│                            │
│      Campaign Image        │  ← 3:2 aspect ratio
│      (200px height)        │  ← Badges (top corners)
│                            │
├────────────────────────────┤
│  Category • Country        │  ← Metadata (12px, gray)
│                            │
│  Campaign Title            │  ← H3, 2 lines max
│                            │
│  Short description text    │  ← Small, muted, 2 lines
│  that explains the...      │
│                            │
│  ▓▓▓▓▓▓░░░░░░░░░░░░░░░    │  ← Progress bar (6px)
│                            │
│  $15,000      15 days      │  ← Stats row
│  raised       left         │
│                            │
│  120 backers               │  ← Extra small text
└────────────────────────────┘
```

---

## Responsive Breakpoints

```css
Mobile:    ≤ 767px
Tablet:    768px - 1199px
Desktop:   ≥ 1200px
```

### Mobile Adjustments
- Single column layouts
- Reduced padding (32px → 16px)
- Smaller typography
- Stacked navigation
- Full-width cards
- Touch-friendly targets (44px min)

---

## Accessibility Standards

### Contrast Ratios
- Body text: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: Clear focus states

### Interactive Elements
- Min touch target: 44px × 44px
- Focus outline: 2px solid primary
- Keyboard navigation: Full support
- ARIA labels: All icons and CTAs

### Visual Feedback
- Hover states: Color change
- Active states: Slight scale/shadow
- Disabled states: Reduced opacity
- Loading states: Spinners/skeletons

---

## Animation Guidelines

### Transitions
```css
Duration: 200-300ms
Easing: ease-in-out
Properties: background, color, transform, shadow
```

### Hover Effects
- Buttons: Background color change
- Cards: Shadow elevation
- Links: Opacity or underline

### Scroll Behavior
```css
scroll-behavior: smooth;
```

---

## Best Practices

### Do's ✅
- Use design system tokens consistently
- Maintain proper spacing hierarchy
- Follow typography scale
- Ensure accessibility standards
- Test on multiple devices
- Use semantic HTML

### Don'ts ❌
- Don't use arbitrary colors
- Don't break spacing scale
- Don't use non-system fonts
- Don't ignore mobile views
- Don't skip accessibility
- Don't use inline styles (use CSS classes)

---

## Component Checklist

When creating new components:

- [ ] Uses design system colors
- [ ] Follows typography scale
- [ ] Respects spacing system
- [ ] Has hover/focus states
- [ ] Is fully responsive
- [ ] Meets accessibility standards
- [ ] Has proper ARIA labels
- [ ] Uses semantic HTML
- [ ] Includes loading states
- [ ] Handles empty states

---

## Resources

- **Font**: [Plus Jakarta Sans on Google Fonts](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Colors**: CSS variables in `globals.css`
- **Components**: Reusable in `/components`
- **Utilities**: Tailwind + custom classes

---

*This design guide ensures consistency across the entire platform and maintains the LaunchGood design language.*

