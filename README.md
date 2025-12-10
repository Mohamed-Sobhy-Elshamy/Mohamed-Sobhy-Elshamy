# FitnessGym Website

A modern, responsive fitness gym website built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Site Chrome
- **Responsive Header**: Fixed header with logo, navigation links, mobile drawer menu, and CTA button
- **Footer**: Social links, address, quick navigation, and contact information

### Home Page
- **Hero Section**: Eye-catching hero with background imagery, value proposition, and call-to-action buttons
- **Feature Cards**: Highlighted benefits and services of the gym
- **Testimonials Carousel**: Interactive carousel showcasing member success stories
- **Trainers Section**: Meet our expert trainers with their specialties and certifications

### Contact Page
- **Contact Form**: Fully validated form with inline error messaging
  - Fields: Name, Email, Phone, Message
  - Client-side validation
  - Success state after submission
- **Contact Information Sidebar**: Address, phone, hours, and embedded map with CTA

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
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
.
├── app/
│   ├── contact/
│   │   └── page.tsx       # Contact page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with Header & Footer
│   └── page.tsx           # Home page
├── components/
│   ├── ContactForm.tsx    # Validated contact form
│   ├── FeatureCards.tsx   # Feature highlights
│   ├── Footer.tsx         # Site footer
│   ├── Header.tsx         # Site header with mobile menu
│   ├── Hero.tsx           # Home page hero
│   ├── Testimonials.tsx   # Testimonial carousel
│   └── Trainers.tsx       # Trainers section
└── data/
    └── index.ts           # Hardcoded data (testimonials, trainers, etc.)
```

## Responsive Design

The website is fully responsive across all breakpoints:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## Key Features

- ✅ Fully responsive design
- ✅ Mobile-first approach
- ✅ Smooth scrolling navigation
- ✅ Form validation with inline error messages
- ✅ Interactive testimonial carousel
- ✅ TypeScript for type safety
- ✅ SEO-friendly metadata
- ✅ Accessible markup

## License

MIT
