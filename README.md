# FitHub - Fitness Platform

A modern, responsive fitness platform built with React, Vite, Tailwind CSS, and React Router.

## 🎯 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Stack**: React 19 with Vite for fast development
- **Routing**: Full navigation with React Router v7
- **Tailwind CSS**: Custom color palette and typography configuration
- **Reusable Components**: Layout primitives (Button, Card, SectionHeading)
- **Custom Hooks**: Screen size detection utility
- **Seeded Data**: JSON data for classes, trainers, testimonials, memberships, and blog posts

## 📁 Project Structure

```
src/
├── components/          # Shared React components
│   ├── Button.jsx       # Reusable button component with variants
│   ├── Card.jsx         # Card container with optional hover effect
│   ├── Layout.jsx       # Main layout with header/footer and navigation
│   ├── SectionHeading.jsx # Typography component for section titles
│   └── index.js         # Component exports
├── pages/              # Page components
│   ├── Home.jsx         # Landing page with hero and features
│   ├── About.jsx        # About page with team and testimonials
│   ├── Classes.jsx      # Classes listing with filtering
│   ├── Membership.jsx   # Membership plans and FAQs
│   ├── Contact.jsx      # Contact form and information
│   ├── Gallery.jsx      # Image gallery of facilities
│   └── Blog.jsx         # Blog listing page
├── hooks/              # Custom React hooks
│   ├── useScreenSize.js # Screen size detection hook
│   └── index.js         # Hook exports
├── data/               # Seeded JSON data
│   ├── classes.json     # Fitness classes data
│   ├── trainers.json    # Trainer profiles
│   ├── testimonials.json # Member testimonials
│   ├── membership.json   # Membership plans
│   └── blog.json        # Blog posts
├── App.jsx             # Main app with routing
├── main.jsx            # React entry point
└── index.css           # Tailwind CSS with custom config
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Tailwind Configuration

Customize colors, typography, and container settings in `tailwind.config.js`:

- **Colors**: Primary (blue), Secondary (slate), Accent (pink)
- **Typography**: Extended with custom heading styles
- **Container**: Centered with responsive padding

### Components

All components support customization through props:

#### Button Component

```jsx
<Button 
  variant="primary|secondary|accent|outline"
  size="sm|md|lg"
  className="custom-class"
>
  Click Me
</Button>
```

#### Card Component

```jsx
<Card hoverable className="custom-class">
  Card content
</Card>
```

#### SectionHeading Component

```jsx
<SectionHeading 
  title="Section Title"
  subtitle="Optional subtitle"
  centered={true}
  className="custom-class"
/>
```

## 📱 Responsive Design

The site is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: ≥ 1024px

Use the `useScreenSize()` hook to detect screen size:

```jsx
import { useScreenSize } from './hooks';

function MyComponent() {
  const { isMobile, isTablet, isDesktop } = useScreenSize();
  // ...
}
```

## 🗺️ Routes

- `/` - Home page
- `/about` - About page with team and testimonials
- `/classes` - Classes listing with level filtering
- `/membership` - Membership plans
- `/contact` - Contact form
- `/gallery` - Facility gallery
- `/blog` - Blog articles

## 📦 Dependencies

- **react**: ^19.2.0 - UI library
- **react-dom**: ^19.2.0 - DOM rendering
- **react-router-dom**: ^7.10.1 - Client-side routing

## 🛠️ Dev Dependencies

- **vite**: ^7.2.4 - Build tool
- **tailwindcss**: ^4.1.17 - CSS framework
- **@tailwindcss/postcss**: ^4.1.17 - Tailwind PostCSS plugin
- **postcss**: ^8.5.6 - CSS processor
- **autoprefixer**: ^10.4.22 - Vendor prefixes
- **eslint**: ^9.39.1 - Code linting

## 🔄 Navigation

The Layout component provides a sticky header with navigation links to all pages and a footer with contact information.

## 📝 Data Structure

### Classes
- id, name, description, duration, level, schedule, instructor, capacity, enrolled, image

### Trainers
- id, name, specialization, experience, bio, image, certifications

### Testimonials
- id, name, role, content, rating, image

### Membership Plans
- id, name, price, duration, description, features, popular

### Blog Posts
- id, title, slug, excerpt, content, author, date, category, image, readTime

## 🎯 Next Steps

The project is ready for:
1. API integration
2. State management (Redux/Context)
3. Form submission handling
4. Authentication
5. Database integration
6. Advanced features and animations

## 📄 License

This project is part of FitHub platform.
