# SIPA - Patient Management System

A desktop application built with Electron and React for managing patient records.

## Prerequisites

- Node.js (v16 or higher)
- npm

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Development Commands

### Building the Application

- **Full build**: `npm run build`
  - Compiles both main process (TypeScript) and renderer process (Webpack)

- **Build main process only**: `npm run build:main`
  - Compiles TypeScript files from `src/` to `dist/`

- **Build renderer only**: `npm run build:renderer`
  - Bundles React components using Webpack

### Running the Application

- **Production build and run**: `npm run start`
  - Builds the entire application and starts Electron

- **Development workflow**: `npm run dev`
  - Compiles TypeScript and starts the application (faster for development)

### Creating Distribution Packages

- **All platforms**: `npm run dist`
- **Windows**: `npm run dist:win` (creates NSIS installer)
- **macOS**: `npm run dist:mac` (creates DMG file)
- **Linux**: `npm run dist:linux` (creates AppImage)

### Additional Commands

- **Production build**: `npm run build:prod`
  - Creates optimized production build using webpack.prod.js

- **Bundle analysis**: `npm run analyze`
  - Analyzes bundle size and opens report in browser

## Project Structure

- **Main Process**: `src/main.ts` - Electron main process
- **Renderer Process**: `src/renderer/` - React frontend
- **Services**: `src/services/` - Business logic
- **Database**: SQLite database (`sipa.db`)
- **Build Output**: `dist/` - Compiled files
- **Distribution**: `release/` - Packaged applications

## Build Process

1. TypeScript compilation (`src/` → `dist/`)
2. Webpack bundling for React components
3. Electron packaging with database and assets
4. Platform-specific distribution creation

The application uses SQLite for data storage and includes user authentication and patient management features.