# Staying in Bern - Community Landing Page

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**🌐 Live Site:** [https://staying-in-bern.vercel.app](https://staying-in-bern.vercel.app)

A modern, accessible, and multilingual landing page built for Staying in Bern—a community organization in Switzerland connecting locals with international volunteers through cultural exchange and meaningful experiences.

![Staying in Bern Hero Section](./docs/screenshot-hero.png)

## 🌟 Project Overview

Delivered as **pro bono work** for a non-profit community organization, this project demonstrates professional-grade web development with a focus on accessibility, internationalization, and code quality.

### Key Features

- 🌍 **Multilingual Support** - English, German, and Spanish with automatic browser language detection
- ♿ **WCAG 2.1 AA Accessible** - Keyboard navigation, screen reader support, focus management
- 🎨 **Modern Design** - Responsive, mobile-first UI built with Tailwind CSS 4
- 🚀 **Performance Optimized** - Next.js Image optimization, code splitting, lazy loading
- 🔍 **SEO Ready** - Comprehensive metadata, JSON-LD structured data, sitemap
- ✅ **Thoroughly Tested** - 49 automated tests (unit, component, and E2E)
- 📱 **Fully Responsive** - Optimized for all devices and screen sizes

## 🛠️ Tech Stack

### Core

- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[React 18](https://react.dev/)** - UI library with modern hooks

### Styling & UI

- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com/)** - Accessible component primitives
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library
- **[Geist Font](https://vercel.com/font)** - Modern typeface by Vercel

### Internationalization

- **[i18next](https://www.i18next.com/)** - Internationalization framework
- **[react-i18next](https://react.i18next.com/)** - React bindings for i18next
- **[i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languageDetector)** - Automatic language detection

### Testing

- **[Vitest](https://vitest.dev/)** - Fast unit testing framework
- **[React Testing Library](https://testing-library.com/react)** - Component testing
- **[Playwright](https://playwright.dev/)** - End-to-end browser testing

### Analytics & Deployment

- **[Vercel Analytics](https://vercel.com/analytics)** - Web analytics and insights
- **[Vercel](https://vercel.com/)** - Deployment and hosting platform

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/deepnclear/Staying-in-bern-landing-page.git
   cd Staying-in-bern-landing-page
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Lint code with ESLint
npm run test         # Run unit tests
npm run test:e2e     # Run end-to-end tests (requires dev server)
```

## 📁 Project Structure

```
staying-in-bern/
├── app/                       # Next.js App Router pages
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout with metadata
│   ├── not-found.tsx         # Custom 404 page
│   ├── privacy/              # Privacy policy
│   ├── terms/                # Terms of service
│   ├── cookies/              # Cookie policy
│   └── copyright/            # Copyright notice
├── components/               # React components
│   ├── ui/                   # Reusable UI primitives
│   ├── hero-section.tsx      # Homepage hero
│   ├── benefits-section.tsx  # Benefits showcase
│   ├── footer.tsx            # Site footer
│   ├── error-boundary.tsx    # Error handling
│   └── ...
├── lib/                      # Utilities and configurations
│   └── i18n/                # Internationalization
│       ├── i18n.ts          # i18n configuration
│       └── locales/         # Translation files
│           ├── en.json      # English translations
│           ├── de.json      # German translations
│           └── es.json      # Spanish translations
├── public/                   # Static assets
├── tests/                    # Unit and component tests
├── e2e/                      # End-to-end tests
└── package.json             # Dependencies and scripts
```

## ♿ Accessibility Features

This project prioritizes accessibility and follows **WCAG 2.1 Level AA** guidelines:

- ✅ **Keyboard Navigation** - All interactive elements accessible via keyboard
- ✅ **Screen Reader Support** - Proper ARIA labels, roles, and live regions
- ✅ **Focus Management** - Visible focus indicators (3px, exceeds WCAG minimum)
- ✅ **Touch Target Sizes** - Minimum 44x44px for all interactive elements
- ✅ **Color Contrast** - WCAG AA compliant contrast ratios
- ✅ **Reduced Motion Support** - Respects `prefers-reduced-motion` preference
- ✅ **Semantic HTML** - Proper heading hierarchy and landmark regions
- ✅ **Alt Text** - Descriptive alternative text for all images

## 🌍 Internationalization

The site supports three languages with automatic detection:

- **English** (en) - Default
- **German** (de) - Deutsch
- **Spanish** (es) - Español

Language detection uses the browser's language preference, with manual switching available via the language selector.

### Adding New Translations

1. Add translation files in `lib/i18n/locales/[lang].json`
2. Update language configuration in `lib/i18n/i18n.ts`
3. Add language option to LanguageSwitcher component

## ✅ Testing

The project includes comprehensive test coverage:

- **29 unit/component tests** (Vitest + React Testing Library)
- **20 E2E tests** (Playwright)
- **Total: 49 automated tests**

### Running Tests

```bash
# Unit and component tests
npm run test                    # Watch mode
npm run test run                # Run once
npm run test:ui                 # Interactive UI
npm run test:coverage           # Coverage report

# End-to-end tests (requires dev server running)
npm run dev                     # Terminal 1
npm run test:e2e               # Terminal 2
npm run test:e2e:ui            # Interactive mode
```

See [TESTING.md](./TESTING.md) for detailed testing documentation.

## 🎨 Design System

### Colors

- **Primary**: `oklch(0.205 0 0)` - Brand color
- **Background**: `oklch(1 0 0)` - White
- **Foreground**: `oklch(0.145 0 0)` - Near black
- **Muted**: `oklch(0.556 0 0)` - Gray

### Typography

- **Font Family**: Geist Sans (primary), Geist Mono (monospace)
- **Heading Scale**: 4xl → 6xl for h1, responsive sizing
- **Body Text**: Base size with responsive scaling

### Spacing

- Consistent 8px grid system
- Container max-width with responsive padding
- Mobile-first breakpoints (sm, md, lg)

## 🔍 SEO Optimization

- ✅ **Meta Tags** - Comprehensive title, description, keywords
- ✅ **Open Graph** - Social media preview cards
- ✅ **Twitter Cards** - Optimized Twitter previews
- ✅ **JSON-LD** - Structured data for search engines
- ✅ **Sitemap** - Auto-generated XML sitemap
- ✅ **Robots.txt** - Search engine directives
- ✅ **Canonical URLs** - Prevent duplicate content
- ✅ **Language Alternates** - Multi-language SEO

## 📊 Performance

Built with performance in mind:

- ⚡ **Next.js Image Optimization** - Automatic image optimization and lazy loading
- ⚡ **Code Splitting** - Automatic route-based code splitting
- ⚡ **Font Optimization** - Self-hosted fonts with `font-display: swap`
- ⚡ **CSS Optimization** - Purged and minified Tailwind CSS
- ⚡ **Analytics** - Lightweight Vercel Analytics

Expected Lighthouse Scores:

- **Performance**: 90-100
- **Accessibility**: 95-100
- **Best Practices**: 90-100
- **SEO**: 95-100

## 🤝 Contributing

While this is a delivered client project, contributions for improvements are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Maintain TypeScript strict mode
- Follow existing code style and conventions
- Add translations for all new user-facing text
- Write tests for new features
- Ensure accessibility standards are met

## 📧 Contact

**Project Developer**: [@deepnclear](https://github.com/deepnclear)

**Client Organization**: Staying in Bern
- Email: hello@stayinginbern.ch
- Instagram: [@stayinginbern](https://www.instagram.com/stayinginbern/)
- Facebook: [Staying in Bern](https://www.facebook.com/people/Staying-in-Bern/61579405777769/)
- LinkedIn: [Connect Bern](https://www.linkedin.com/company/connect-bern-staying-in-bern/about/)

## 💝 Acknowledgments

This landing page was developed **pro bono** to support community building and social connection in Bern, Switzerland. The project demonstrates the power of technology in bringing people together and fostering meaningful relationships across cultures.

### Special Thanks

- **Staying in Bern team** for trusting me with their digital presence
- **Next.js team** for an incredible framework
- **Vercel** for seamless deployment
- **Open source community** for the amazing tools that made this possible

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ and code**

© 2025 Staying in Bern. Developed by [deepnclear](https://github.com/deepnclear)
