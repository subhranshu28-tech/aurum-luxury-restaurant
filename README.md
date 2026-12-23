# AURUM — Fine Dining

A cinematic, responsive restaurant website concept built around an editorial black-and-gold identity. The site includes a seasonal menu, story and chef features, gallery, contact details, and a validated frontend-only reservation request form.

## Features

- Responsive layout for desktop, tablet, and mobile
- Accessible sticky navigation and mobile menu
- Scroll-triggered reveals with GSAP and reduced-motion support
- Motion-enhanced menu filtering with Framer Motion
- Seasonal menu cards and responsive photography
- Reservation form validation with a clear demo-submission notice
- Keyboard-dismissible introduction dialog
- Lazy-loaded supporting photography

## Stack

- React 18 and Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- Framer Motion
- Lucide React

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Deployment

The project is configured for Vercel's Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The reservation flow is a frontend demo and does not transmit or persist bookings. Replace it with a trusted booking backend before accepting real reservations. Photography is loaded from Unsplash URLs.

## Preview

![AURUM desktop preview](./screenshots/aurum-desktop.png)
