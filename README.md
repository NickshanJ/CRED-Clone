# CRED Clone

A polished one-page landing page built with React and Vite, inspired by the CRED brand. This project uses modern frontend tools to create a fast, responsive, and animated single-page experience.

## Project Overview

- Single-page app layout using React component composition
- Tailwind CSS for utility-first styling
- Framer Motion for smooth animations and transitions
- Intersection Observer to reveal sections on scroll
- Responsive landing page sections with CTA and testimonial layout

## Key Features

- Hero section with a strong introduction
- Exclusive benefits section
- Feature listings with visual highlights
- Animated stats counter
- App showcase and brand marquee
- Testimonials and security section
- Download CTA and footer

## Tech Stack

- React 19
- Vite 4+ for fast development and build
- Tailwind CSS 4
- Framer Motion
- React Icons
- React CountUp
- React Intersection Observer
- ESLint for code quality

## Installed Packages

### Dependencies

- `react`
- `react-dom`
- `@tailwindcss/vite`
- `tailwindcss`
- `framer-motion`
- `react-countup`
- `react-icons`
- `react-intersection-observer`

### Dev Dependencies

- `vite`
- `@vitejs/plugin-react`
- `eslint`
- `@eslint/js`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- `globals`
- `@types/react`
- `@types/react-dom`

## Project Structure

- `src/App.jsx` — main one-page layout that renders all sections
- `src/components/` — reusable page sections and UI blocks
  - `Navbar.jsx`
  - `Hero.jsx`
  - `ExclusiveSection.jsx`
  - `FeaturesSection.jsx`
  - `StatsSection.jsx`
  - `AppShowcase.jsx`
  - `MarqueeSection.jsx`
  - `TestimonialsSection.jsx`
  - `SecuritySection.jsx`
  - `DownloadCTA.jsx`
  - `Footer.jsx`
- `src/hooks/useReveal.js` — intersection observer hook for scroll reveal animations
- `src/assets/` — static assets used in the landing page

## How the One-Page Layout Works

- `App.jsx` defines the page structure and renders each section in order
- Each component represents a distinct section of the landing page
- Tailwind CSS classes handle spacing, layout, and responsiveness
- `useReveal` uses `IntersectionObserver` to add a `visible` class when sections enter the viewport
- Animations are enhanced with `framer-motion` and enter/exit motion effects

## Available Scripts

From the project root, run:

- `npm install` — install dependencies
- `npm run dev` — start the development server
- `npm run build` — build the production bundle
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint over the source files

## Getting Started

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Open the local Vite URL shown in the console

## Notes

- This project is built as a single-page landing experience, not a multi-route application
- Use the component structure to add or update sections quickly
- Tailwind gives fast visual iteration without custom CSS complexity
- Some parts of the UI use inline styling or custom CSS because Tailwind classes could not be applied correctly in every layout case, so those sections were styled directly where needed
