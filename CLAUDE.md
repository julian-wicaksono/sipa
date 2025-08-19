# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run build` - Compiles both main process (TypeScript) and renderer process (Webpack)
- `npm run build:main` - Compiles main process TypeScript to dist/
- `npm run build:renderer` - Bundles renderer React components with Webpack
- `npm run start` - Builds and starts the Electron application
- `npm run dev` - Compiles TypeScript and starts the app (development workflow)

## Project Architecture

This is an Electron application with a React frontend for managing patient records (SIPA system).

### Main Process (Node.js)
- **Entry**: `src/main.ts` - Creates BrowserWindow, loads renderer, sets up IPC handlers
- **Handlers**: `src/handler/` - IPC message handlers (authHandler.ts)
- **Services**: `src/services/` - Business logic (authService.ts, patientService.ts)
- **Database**: `src/helpers/databaseHelper.ts` - SQLite database initialization and connection
- **Preload**: `src/preload.ts` - Exposes secure API to renderer via contextBridge

### Renderer Process (React)
- **Entry**: `src/renderer/index.tsx` - React app mounting point
- **Main App**: `src/renderer/App.tsx` - Root component with view routing
- **Components**: `src/renderer/components/` - LoginForm, RegisterForm, Dashboard
- **Types**: TypeScript definitions in `src/types/` and `src/renderer/types/`

### Database Schema
SQLite database (`sipa.db`) with tables:
- `users` - Authentication (username, password, last_login)
- `patients` - Patient records (fullname, nickname, birthdate, phone)
- `guardians` - Guardian information
- `patient_guardian` - Many-to-many relationship
- `patient_histories` - Medical history records

### Key Patterns
- IPC communication via contextBridge for security
- TypeScript path aliases: `@services/*`, `@handlers/*` 
- Promise-based async patterns in services
- React functional components with hooks
- Hash-based routing in renderer
- bcryptjs for password hashing