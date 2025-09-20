# replit.md

## Overview

RealtyFlow Pro is a comprehensive real estate team management platform designed to streamline employee onboarding, training automation, and data backup recovery. The application is built as a full-stack web application with a modern React frontend and Express.js backend, specifically tailored for real estate professionals to manage their teams efficiently.

The platform features a marketing website with sections for showcasing services, success stories, and a contact form for lead generation. The core functionality focuses on automating training processes, reducing onboarding time, and providing enterprise-grade data protection for real estate agencies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod for form validation and type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: tsx for TypeScript execution during development
- **Build**: esbuild for fast production bundling
- **Storage**: In-memory storage implementation with interface for future database integration

### Database & ORM
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (configured but using in-memory storage currently)
- **Migrations**: Drizzle Kit for schema management and migrations
- **Schema**: Shared schema definitions using Drizzle with Zod integration for validation

### UI/UX Design System
- **Component Library**: Comprehensive shadcn/ui components with Radix UI primitives
- **Design System**: Professional real estate-focused design with custom color scheme
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Accessibility**: Built on Radix UI primitives for accessibility compliance

### Development & Build Pipeline
- **Monorepo Structure**: Organized into `client/`, `server/`, and `shared/` directories
- **Hot Reload**: Vite HMR for fast development feedback
- **TypeScript**: Strict type checking across frontend and backend
- **Path Aliases**: Configured for clean imports and better code organization

## External Dependencies

### Core Runtime Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **express**: Web application framework for Node.js backend
- **drizzle-orm**: Modern TypeScript ORM for database operations

### Frontend UI Libraries
- **@radix-ui/***: Comprehensive set of low-level UI primitives for building accessible components
- **@tanstack/react-query**: Powerful data synchronization for React applications
- **react-hook-form**: Performant, flexible forms with easy validation
- **wouter**: Minimalist routing library for React

### Development & Build Tools
- **vite**: Fast build tool and development server
- **tailwindcss**: Utility-first CSS framework
- **typescript**: Type safety and modern JavaScript features
- **drizzle-kit**: CLI companion for Drizzle ORM migrations and introspection

### Styling & Design
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Building type-safe variant APIs
- **clsx**: Utility for constructing className strings conditionally

### Form Handling & Validation
- **zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Validation resolvers for React Hook Form

### Image & Asset Handling
- **lucide-react**: Beautiful & consistent icon library
- **date-fns**: Modern JavaScript date utility library

The architecture emphasizes type safety, developer experience, and scalability while maintaining a clean separation between client, server, and shared code. The current implementation uses in-memory storage but is designed to easily transition to PostgreSQL when needed.