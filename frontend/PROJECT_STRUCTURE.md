# Elevare Project Structure

## 📁 Directory Organization

```
elevare-mental-health/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles & Tailwind config
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Homepage component
├── components/                   # Reusable components
│   ├── animations/              # Animation components
│   ├── sections/                # Page section components
│   └── ui/                      # UI components (buttons, cards, etc.)
├── hooks/                       # Custom React hooks
│   └── useScrollDetection.ts    # Scroll detection hooks
├── lib/                         # Library code & constants
│   └── constants.ts             # Data constants & configurations
├── types/                       # TypeScript type definitions
│   └── index.ts                 # Main type definitions
├── utils/                       # Utility functions
│   └── index.ts                 # Helper functions
├── public/                      # Static assets
│   └── elevare_hero.png         # Hero banner image
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies & scripts
├── postcss.config.js           # PostCSS configuration
├── PROJECT_STRUCTURE.md        # This file
├── README.md                   # Project documentation
├── tailwind.config.js          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

## 🎯 Key Features

### ✅ Clean Architecture
- **Separation of Concerns**: Components, hooks, types, and utilities are properly separated
- **Type Safety**: Comprehensive TypeScript definitions
- **Code Organization**: Logical folder structure for scalability

### ✅ Performance Optimized
- **Minimal Dependencies**: Only essential packages included
- **Tree Shaking**: Unused code elimination
- **Security**: Latest Next.js version with security patches

### ✅ Developer Experience
- **Path Aliases**: Clean imports with `@/` prefix
- **ESLint**: Code quality enforcement
- **TypeScript**: Strict mode enabled
- **Hot Reload**: Fast development iteration

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Type Checking**:
   ```bash
   npm run type-check
   ```

4. **Linting**:
   ```bash
   npm run lint
   ```

## 📦 Dependencies

### Production
- **Next.js 14.2.33**: React framework with App Router
- **React 18.2.0**: UI library
- **Framer Motion 10.16.0**: Animation library
- **React Confetti 6.1.0**: Celebration animations

### Development
- **TypeScript 5.0.0**: Type safety
- **Tailwind CSS 3.3.0**: Utility-first CSS
- **ESLint**: Code quality
- **PostCSS**: CSS processing

## 🎨 Design System

### Colors
- **Primary**: Deep blue (#1E3A8A)
- **Accent**: Soft purple (#7C3AED)
- **Success**: Green (#10B981)
- **Teal**: (#14B8A6)
- **Neutrals**: Various grays

### Typography
- **Headings**: Poppins (bold, sans-serif)
- **Body**: Inter (regular, sans-serif)

### Components
- **Buttons**: Rounded, gradient backgrounds
- **Cards**: Subtle shadows, hover effects
- **Navigation**: Fixed header with backdrop blur
- **Forms**: Clean inputs with focus states

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)
- Strict mode enabled
- Path aliases configured
- Modern module resolution

### Tailwind (`tailwind.config.js`)
- Custom color palette
- Extended utilities
- Responsive breakpoints

### ESLint (`.eslintrc.json`)
- Next.js recommended rules
- TypeScript support
- Custom rule overrides

### Next.js (`next.config.js`)
- Image optimization
- Performance optimizations
- Security headers

## 📝 Code Standards

### Naming Conventions
- **Components**: PascalCase (`HomePage.tsx`)
- **Hooks**: camelCase with `use` prefix (`useScrollDetection.ts`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`MentalHealthProblem`)

### File Organization
- **One component per file**
- **Co-located types and interfaces**
- **Consistent import ordering**
- **Clear component boundaries**

## 🚀 Future Enhancements

### Planned Structure
- **API Routes**: `/app/api/` for backend endpoints
- **Database**: Prisma ORM integration
- **Authentication**: NextAuth.js setup
- **Testing**: Jest and React Testing Library
- **Storybook**: Component documentation

### Scalability
- **Component Library**: Reusable UI components
- **State Management**: Zustand or Redux Toolkit
- **Internationalization**: Next.js i18n
- **Monitoring**: Analytics and error tracking

---

**Elevare** - Empowering mental wellness across Jammu & Kashmir  
*SIH ID: 25092 | Built with ❤️ for student mental health*
