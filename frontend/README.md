# Elevare - Mental Health Support Platform

A comprehensive mental health support website designed specifically for college students in Jammu and Kashmir. Built with Next.js, React, and Tailwind CSS.

## Features

- **AI-Guided First-Aid Support**: Interactive chat for coping strategies and professional referrals
- **Confidential Booking System**: Appointments with on-campus counselors or helplines
- **Psychoeducational Resource Hub**: Videos, relaxation audio, and wellness guides in regional languages (Hindi, Urdu, English)
- **Peer Support Platform**: Moderated peer-to-peer forum with trained student volunteers
- **Admin Dashboard**: Anonymous data analytics for institutions to spot trends and plan interventions

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Fonts**: Poppins (headings), Inter (body text)

## Design System

### Color Palette
- **Primary**: Deep blue (#1E3A8A) for trust
- **Accent**: Soft purple (#7C3AED) for creativity
- **Success**: Green (#10B981) for growth
- **Teal**: (#14B8A6) for buttons and highlights
- **Neutrals**: Grays for backgrounds and text

### Typography
- **Headings**: Poppins (bold, sans-serif)
- **Body Text**: Inter (regular, sans-serif)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Homepage component
├── public/
│   └── elevare_hero.png     # Fallback hero image
├── tailwind.config.js       # Tailwind CSS configuration
├── next.config.js          # Next.js configuration
└── package.json            # Dependencies and scripts
```

## Key Components

- **ParticleEffect**: Floating particle background animation
- **TypingText**: Auto-typing text for chat preview
- **ConfettiHearts**: Celebration animation for milestones
- **AccordionItem**: FAQ accordion component

## Responsive Design

The website is built mobile-first and includes:
- Responsive navigation with mobile menu
- Adaptive grid layouts
- Touch-friendly interactive elements
- Optimized images with lazy loading

## Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- High contrast color combinations
- Semantic HTML structure

## Performance

- Image optimization with Next.js Image component
- Lazy loading for images and components
- Optimized animations with Framer Motion
- Minimal bundle size with tree shaking

## License

© 2025 Elevare — SIH ID: 25092. Empowering mental wellness across Jammu & Kashmir.
