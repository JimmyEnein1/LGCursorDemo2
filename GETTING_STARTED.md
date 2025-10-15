# Getting Started - Crowdfunding Platform

Welcome! Your crowdfunding platform is ready to use. This guide will help you navigate and understand the application.

---

## 🚀 Quick Start

Your app is already running at **http://localhost:3001**

If you need to restart it:
```bash
npm run dev
```

---

## 📱 Pages Overview

### 1. Home Page (`/`)
**URL:** http://localhost:3001

**Features:**
- Beautiful gradient hero section with value proposition
- Search bar to find campaigns
- Stats strip showing platform metrics
- Three carousels:
  - 🔥 Trending Now - Most popular campaigns
  - ✨ Spotlight Campaigns - Featured campaigns
  - 💡 Curated For You - Personalized recommendations

**Try it:**
- Click "Explore Campaigns" to browse all campaigns
- Use the search bar to find specific causes
- Scroll through the carousels

---

### 2. Campaign List (`/campaigns`)
**URL:** http://localhost:3001/campaigns

**Features:**
- Grid view of all campaigns (9 per page)
- Advanced filtering:
  - Category dropdown (Emergency Relief, Education, etc.)
  - Country dropdown
  - Zakat Verified toggle
  - Sort options (Trending, Ending Soon, Newest, Most Funded)
- Active filter display with "Clear All" option
- Pagination controls
- Results count

**Try it:**
- Filter by "Emergency Relief" category
- Toggle "Zakat Verified Only"
- Sort by "Ending Soon"
- Navigate through pages
- Click any campaign card to view details

---

### 3. Campaign Detail (`/campaign/[id]`)
**URL:** http://localhost:3001/campaign/1

**Features:**

**Left Column:**
- Large campaign image
- Organizer information
- Three tabs:
  - **Story** - Full campaign narrative
  - **Updates** - Campaign progress updates
  - **Comments** - Donor comments and messages

**Right Sticky Panel:**
- Current funding amount
- Progress bar visualization
- Goal amount
- Backers count
- Days remaining
- Preset donation amounts ($25, $50, $100, $250, $500, $1000)
- Custom amount input
- "Donate Now" button
- Social sharing buttons (Facebook, Twitter, WhatsApp)

**Try it:**
- Switch between Story, Updates, and Comments tabs
- Select a preset donation amount
- Enter a custom amount
- Click "Donate Now" (demo mode)
- Try the share buttons

---

### 4. Create Campaign (`/create`)
**URL:** http://localhost:3001/create

**Features:**
- Campaign creation form with:
  - Title input
  - Description textarea
  - Category selection
  - Country selection
  - Funding goal input
  - Duration dropdown (15, 30, 45, 60 days)
  - Zakat eligible checkbox
- Form validation
- Info box explaining the review process

**Try it:**
- Fill out the form
- Toggle Zakat eligible
- Click "Create Campaign" to submit (demo mode)

---

## 🎨 Design System

The platform follows the LaunchGood design system:

### Colors
- **Primary Green:** #00B67A (buttons, progress bars, links)
- **Gradient:** Light green to medium green (hero sections)
- **Background:** #F9F9F9 (page background)
- **Surface:** White (cards)

### Typography
- **Font:** Plus Jakarta Sans (imported from Google Fonts)
- **Headings:** Bold (700 weight)
- **Body:** Regular (400 weight)
- **Buttons:** SemiBold (600 weight), UPPERCASE

### Components
- **Buttons:** Rounded pill shape (24px radius)
- **Cards:** 16px border radius, subtle shadow
- **Progress Bars:** 6px height, green fill
- **Navigation:** 72px height, sticky

---

## 📊 Sample Data

The platform includes 8 sample campaigns:

1. **Emergency Relief for Gaza Families** (Palestine)
   - $145,000 raised of $200,000
   - Zakat Verified ✓

2. **Build a Water Well in Rural Kenya** (Kenya)
   - $8,500 raised of $15,000
   - Zakat Verified ✓

3. **Orphan Education Fund - Syria** (Syria)
   - $32,000 raised of $50,000
   - Zakat Verified ✓

4. **Mobile Medical Clinic for Rohingya Refugees** (Bangladesh)
   - $45,000 raised of $75,000
   - Zakat Verified ✓

5. **Rebuild Homes After Earthquake in Turkey** (Turkey)
   - $125,000 raised of $500,000

6. **Vocational Training for Women in Afghanistan** (Afghanistan)
   - $18,000 raised of $40,000
   - Zakat Verified ✓

7. **Feed Hungry Families in Yemen** (Yemen)
   - $15,000 raised of $25,000
   - Zakat Verified ✓

8. **Solar Power for Rural School in Pakistan** (Pakistan)
   - $6,500 raised of $12,000

---

## 🧪 Testing Scenarios

### Scenario 1: Browse and Filter
1. Go to home page
2. Click "Explore Campaigns"
3. Filter by "Education" category
4. Sort by "Most Funded"
5. View results

### Scenario 2: Search and Donate
1. Use search bar on home page
2. Search for "water"
3. Click on "Build a Water Well in Rural Kenya"
4. Read the story
5. Select $100 preset amount
6. Click "Donate Now"

### Scenario 3: Filter Zakat Campaigns
1. Go to campaigns page
2. Toggle "Zakat Verified Only"
3. See only verified campaigns
4. Click on any campaign
5. Notice the "✓ Zakat Verified" badge

### Scenario 4: Create Campaign
1. Click "Start" in navigation
2. Fill out campaign form
3. Select category and country
4. Set funding goal
5. Submit form

---

## 🎯 Key Features to Explore

### Navigation
- **Logo** - Returns to home page
- **Browse Campaigns** - Opens campaign list
- **Start Campaign** - Opens creation form
- **Explore Button** - Secondary CTA
- **Start Button** - Primary CTA

### Carousels
- Horizontal scrolling
- Arrow navigation buttons
- Smooth animations
- Disabled state when at edges

### Campaign Cards
- Image with badges (Featured, Zakat Verified)
- Category and country tags
- Title and description
- Progress bar
- Funding stats
- Backer count
- Days remaining
- Hover effects

### Filters
- Multi-select capability
- Active filter display
- Clear all option
- Results update in real-time

### Donation Panel
- Sticky positioning (follows scroll)
- Preset amounts
- Custom input
- Real-time validation
- Share functionality

---

## 📱 Responsive Design

The platform is fully responsive:

### Desktop (≥1200px)
- 3-column campaign grid
- Full navigation menu
- Side-by-side layouts
- Large typography

### Tablet (768-1199px)
- 2-column campaign grid
- Condensed navigation
- Adjusted spacing

### Mobile (≤767px)
- Single column layout
- Hamburger menu (navigation)
- Smaller typography
- Touch-friendly buttons (44px min)
- Full-width cards

**Try it:**
- Resize your browser window
- Test on mobile device
- Check all breakpoints

---

## 🎨 Customization

### Change Primary Color
Edit `app/globals.css`:
```css
--color-primary: #00B67A; /* Change this */
```

### Add New Category
Edit `lib/data.ts`:
```typescript
export const categories = [
  "All Categories",
  "Your New Category", // Add here
  ...
];
```

### Modify Campaign Data
Edit `lib/data.ts`:
```typescript
export const campaigns: Campaign[] = [
  {
    id: 9,
    title: "Your Campaign",
    // ... add your data
  }
];
```

---

## 🔧 Development

### Project Structure
```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout (nav + footer)
│   ├── page.tsx           # Home page
│   ├── globals.css        # Design system CSS
│   ├── campaigns/         # Campaign list
│   ├── campaign/[id]/     # Campaign detail
│   └── create/            # Create campaign
├── components/            # Reusable components
│   ├── CampaignCard.tsx  # Campaign card
│   └── Carousel.tsx      # Carousel component
├── lib/                   # Utilities and data
│   └── data.ts           # Mock campaign data
└── public/               # Static assets
```

### Add New Page
1. Create file in `app/` directory
2. Export default component
3. Add link in navigation

### Add New Component
1. Create file in `components/`
2. Export component
3. Import where needed

---

## 📚 Documentation

- **README.md** - Project overview and setup
- **DESIGN_GUIDE.md** - Complete design system documentation
- **API_SPEC.md** - Backend API specification for future integration
- **GETTING_STARTED.md** - This file!

---

## 🐛 Troubleshooting

### Port Already in Use
If port 3001 is in use, Next.js will try 3002, 3003, etc.

### Changes Not Showing
The dev server auto-reloads. If issues persist:
```bash
# Stop the server (Ctrl+C)
# Clear Next.js cache
rm -rf .next
# Restart
npm run dev
```

### Styling Issues
Make sure Tailwind is processing:
```bash
# Check tailwind.config.ts includes all paths
# Verify globals.css is imported in layout.tsx
```

---

## 🚀 Next Steps

### For Development
1. Connect to a real backend API
2. Implement user authentication
3. Add payment gateway integration
4. Set up database
5. Deploy to production

### For Design
1. Add more animations
2. Create loading states
3. Add error boundaries
4. Implement skeleton screens
5. Add dark mode

### For Features
1. User profiles
2. Campaign analytics
3. Email notifications
4. Social sharing rewards
5. Recurring donations
6. Campaign milestones
7. Backer rewards
8. Campaign comments
9. Live donation feed
10. Campaign recommendations

---

## 💡 Tips

- **Navigation:** Use the top nav bar to move between pages
- **Search:** Try searching for keywords like "water", "education", "relief"
- **Filters:** Combine multiple filters for specific results
- **Mobile:** Test on mobile for the full responsive experience
- **Design:** Check DESIGN_GUIDE.md for all design specifications
- **API:** See API_SPEC.md for backend integration details

---

## 🎉 Enjoy!

Your crowdfunding platform is ready to use. Explore all the features, test the functionality, and customize it to your needs!

**Questions or issues?** Check the documentation files or review the code comments.

---

**Built with ❤️ using Next.js 14, React 18, TypeScript, and Tailwind CSS**

