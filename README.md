# FitZone Gym Website

A modern, responsive gym website built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

### About Page
- **Gym Story**: Detailed narrative about the gym's journey and evolution
- **Mission Statement**: Clear articulation of the gym's purpose and commitment
- **Core Values**: Three pillars (Community, Excellence, Empowerment) with engaging visual cards
- **Stat Counters**: Dynamic display of key metrics
  - 15+ Years Operating
  - 2,500+ Active Members
  - 25 Expert Trainers

### Trainer Profiles
- **Responsive Grid Layout**: Showcases 6 expert trainers with professional profiles
- **Detailed Information**: Each trainer card includes:
  - Name and professional title
  - Bio and background
  - Specialties with visual tags
  - Certifications list
  - Social media links (Instagram, Twitter, LinkedIn)
- **Seeded Data**: Hardcoded trainer information covering various fitness specialties:
  - Strength Training & Powerlifting
  - HIIT & Cardio
  - Yoga & Wellness
  - Bodybuilding & Nutrition
  - Functional Fitness
  - CrossFit & Athletic Performance

### Gallery Page
- **Responsive Image Grid**: Masonry-style layout showcasing gym facilities
- **Category Filters**: Interactive filtering system with 5 categories:
  - All
  - Strength Training
  - Cardio
  - Studios
  - Amenities
- **Lightbox Feature**: Click any image for full-screen enlargement with:
  - Smooth overlay transitions
  - Keyboard navigation (ESC to close)
  - Accessible controls and labels
- **15 Gallery Items**: Placeholder images representing different facility areas

## Accessibility Features

- **Semantic HTML**: Proper use of heading hierarchy (h1-h4)
- **Alt Text**: Descriptive alternative text for all images
- **ARIA Labels**: Screen reader support for interactive elements
- **Keyboard Navigation**: Full keyboard accessibility for lightbox and filters
- **Focus Management**: Visible focus indicators and logical tab order

## Responsive Design

- **Mobile-First Approach**: Optimized for all screen sizes
- **Breakpoints**:
  - Mobile: < 768px (single column)
  - Tablet: 768px - 1023px (2 columns)
  - Desktop: ≥ 1024px (3 columns)
- **Flexible Grid**: Uses CSS Grid and Flexbox for fluid layouts
- **Touch-Friendly**: Adequate spacing for touch targets on mobile devices

## Shared Components

- **SectionHeading**: Reusable heading component with optional subtitle and centering
- **Card**: Versatile card component with hover effects
- **StatCounter**: Animated counter display for statistics
- **TrainerCard**: Comprehensive trainer profile card
- **Lightbox**: Modal image viewer with accessibility features
- **Navigation**: Persistent navigation header across all pages

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (SVG)
- **Font**: Geist Sans & Geist Mono

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx          # About page with story, mission, values
│   ├── trainers/
│   │   └── page.tsx          # Trainer profiles grid
│   ├── gallery/
│   │   └── page.tsx          # Image gallery with filters
│   ├── layout.tsx            # Root layout with navigation
│   ├── page.tsx              # Homepage
│   └── globals.css           # Global styles
├── components/
│   ├── Card.tsx              # Reusable card component
│   ├── Lightbox.tsx          # Image lightbox modal
│   ├── Navigation.tsx        # Site navigation header
│   ├── SectionHeading.tsx    # Reusable section heading
│   ├── StatCounter.tsx       # Stat display component
│   └── TrainerCard.tsx       # Trainer profile card
└── public/                   # Static assets
```

## Pages

- **/** - Homepage with hero section and feature overview
- **/about** - About page with gym story, mission, values, and stats
- **/trainers** - Trainer profiles with detailed information
- **/gallery** - Facility gallery with category filters and lightbox

## Future Enhancements

- Database integration for dynamic content
- User authentication and member portal
- Class schedule and booking system
- Online payment integration
- Blog for fitness tips and news
- Contact form with email notifications

## License

This project is for demonstration purposes.
