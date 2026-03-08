# HardTruth App

A minimalist, high-impact quote dissemination tool designed for strength and clarity.

## Features

- **TRUTHS**: Infinite vertical swipe feed of powerful quotes.
- **MARKED**: Save quotes that resonate with you.
- **SHARE**: Generate branded images with watermarks for social media.
- **PWA**: Installable on mobile devices.

## Tech Stack

- React 19
- TypeScript
- Tailwind CSS
- Framer Motion (Gestures)
- Zustand (State Management)
- Vite (Build Tool)

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Project Structure

- `src/components`: Reusable UI components (`QuoteCard`, `SwipeContainer`).
- `src/pages`: Main application screens (`Home`, `Marked`, `Settings`).
- `src/store`: State management logic.
- `src/assets`: Static assets including `quotes.json`.

## PWA

The app is configured as a PWA. To test the installation experience, build the app and serve it using a static file server, or use Chrome DevTools "Application" tab.
