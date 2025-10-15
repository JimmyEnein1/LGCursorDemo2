# Crowdfunding Platform

A modern, beautiful crowdfunding platform built with Next.js 14, React, TypeScript, and Tailwind CSS, following the LaunchGood design system.

## 🌟 Features

### Home Page
- **Hero Section** with compelling value statement and clear call-to-action
- **Search Bar** for finding campaigns by keywords, causes, or locations
- **Three Carousels**: Trending, Spotlight, and Curated campaigns
- **Stats Strip** displaying key metrics: donors, campaigns, funds raised, and countries served
- Beautiful gradient backgrounds and modern UI

### Campaign List Page
- **Grid Layout** with responsive campaign cards
- **Advanced Filters**:
  - Category filter (Emergency Relief, Education, Healthcare, etc.)
  - Country filter
  - Zakat Verified toggle
  - Sort options (Trending, Ending Soon, Newest, Most Funded)
- **Pagination** with page navigation
- **Search Integration** from home page
- Active filter display with clear all option

### Campaign Detail Page
- **Left Column**:
  - High-quality campaign image
  - Organizer information
  - Tabbed interface for Story, Updates, and Comments
  - Rich text story content
  - Update timeline
  - Donor comments with amounts
- **Right Sticky Panel**:
  - Real-time funding progress
  - Raised amount and goal
  - Progress bar visualization
  - Backers and days left counters
  - Preset giving levels ($25, $50, $100, $250, $500, $1000)
  - Custom donation amount input
  - Prominent donate button
  - Social sharing buttons (Facebook, Twitter, WhatsApp)

### Create Campaign Page
- Comprehensive campaign creation form
- Category and country selection
- Funding goal and duration settings
- Zakat eligibility option
- Clear instructions and validation

## 🎨 Design System

Following LaunchGood design principles:

### Typography
- **Font**: Plus Jakarta Sans (imported from Google Fonts)
- **Heading Scale**: H1-H6 with responsive sizing
- **Body Text**: Large (18px), Base (16px), Small (14px), Extra Small (12px)
- **Weight**: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

### Color System
- **Primary**: #00B67A (Green)
- **Primary Dark**: #008F5E (Hover state)
- **Gradient**: #C6EBCB → #61D293
- **Background**: #F9F9F9
- **Surface**: #FFFFFF
- **Text**: #1A1A1A
- **Muted Text**: #4B5563
- **Accent Pink**: #F5E6F2
- **Accent Purple**: #EAE4F7

### Layout
- **Max Width**: 1200px
- **Spacing Scale**: 4px, 8px, 16px, 24px, 32px, 64px
- **Border Radius**: 16px (cards), 24px (buttons)
- **Shadows**: Subtle for cards, elevated for modals

### Components
- **Buttons**: Primary (filled green) and Secondary (outlined)
- **Cards**: White background, 16px radius, subtle shadow
- **Progress Bars**: 6px height, green fill
- **Navigation**: 72px height, sticky top bar

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Run the development server**:
```bash
npm run dev
```

3. **Open your browser**:
Navigate to [http://localhost:3001](http://localhost:3001)

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with navigation and footer
│   ├── page.tsx                # Home page with hero, search, carousels
│   ├── globals.css             # Design system CSS with LaunchGood tokens
│   ├── campaigns/
│   │   └── page.tsx            # Campaign list with filters and pagination
│   ├── campaign/
│   │   └── [id]/
│   │       └── page.tsx        # Campaign detail with sticky donation panel
│   └── create/
│       └── page.tsx            # Create campaign form
├── components/
│   ├── CampaignCard.tsx        # Reusable campaign card component
│   └── Carousel.tsx            # Horizontal scrolling carousel
├── lib/
│   └── data.ts                 # Mock campaign data and types
├── public/                     # Static assets
├── package.json                # Dependencies
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🛠️ Technologies

- **Next.js 14** - React framework with App Router
- **React 18** - UI library with hooks
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Plus Jakarta Sans** - Modern, professional font

## 📊 Mock Data

The platform includes 8 sample campaigns covering various categories:
- Emergency Relief (Gaza, Turkey, Yemen)
- Water & Sanitation (Kenya)
- Education (Syria, Pakistan)
- Healthcare (Bangladesh)
- Women Empowerment (Afghanistan)
- Food Security (Yemen)

Each campaign includes:
- Complete story and description
- Funding progress and goals
- Backer counts and days remaining
- Updates and comments
- Zakat verification status
- Category and country tags

## 🎯 Key Features

### Accessibility
- Minimum 4.5:1 contrast ratios
- Focus states on interactive elements
- ARIA labels for icons and buttons
- Minimum 44px touch targets
- Keyboard navigation support

### Responsive Design
- Desktop (≥1200px)
- Tablet (768-1199px)
- Mobile (≤767px)
- Fluid typography and spacing

### User Experience
- Smooth transitions and hover effects
- Loading states and empty states
- Clear visual hierarchy
- Intuitive navigation
- Social sharing integration

## 🔄 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Pages Overview

### Home (`/`)
Landing page with hero, search, carousels, and stats

### Campaigns (`/campaigns`)
Browse all campaigns with filters and pagination

### Campaign Detail (`/campaign/[id]`)
View full campaign details and donate

### Create Campaign (`/create`)
Start a new fundraising campaign

## 💡 Future Enhancements

- User authentication and profiles
- Real-time donation updates
- Payment gateway integration
- Email notifications
- Campaign analytics dashboard
- Mobile app version
- Multi-language support
- Advanced search with Algolia
- Campaign sharing rewards
- Recurring donation options

## 📝 License

MIT

## 🤝 Contributing

This is a demo project. Feel free to use it as a template for your own crowdfunding platform!

---

Built with ❤️ using Next.js and the LaunchGood design system
