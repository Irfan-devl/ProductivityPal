# My PA - Personal Productivity Assistant

## Overview

My PA is a sleek, dark-themed task management application designed as a personal productivity assistant. The application helps users organize their tasks across different timeframes (daily, weekly, monthly, yearly) with a focus on visual progress tracking and gamification. Built as a full-stack web application with a React frontend and Express backend, it features a minimalist dark interface with neon accent colors and animated progress visualization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API with dedicated routes for task management
- **Data Validation**: Zod schemas for request/response validation
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations
- **Development Setup**: Hot module replacement with Vite integration

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database
- **Schema Management**: Drizzle migrations with shared schema definitions
- **Storage Abstraction**: Interface-based storage layer allowing multiple implementations

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Model**: Simple username/password authentication system
- **Security**: Basic session-based authentication without JWT complexity

### Task Management System
- **Categories**: Five distinct task categories (Daily Missions, Weekly Objectives, Monthly Sprints, Yearly Quests, Common Tasks)
- **Priority Levels**: Three-tier priority system (low, medium, high)
- **Progress Tracking**: Completion statistics with percentage calculations
- **Visual Feedback**: Animated progress rings and completion hub

### Design Patterns
- **Component Composition**: Modular UI components with clear separation of concerns
- **Server-Client Communication**: RESTful API with standardized error handling
- **Type Safety**: End-to-end TypeScript with shared types between frontend and backend
- **Responsive Design**: Mobile-first approach with adaptive layouts

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **Backend Framework**: Express.js with TypeScript support via tsx
- **Build Tools**: Vite with React plugin and TypeScript configuration

### Database and ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database provider
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### UI Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Shadcn/ui**: Pre-built components using Radix UI and Tailwind CSS
- **Lucide React**: Icon library for consistent iconography

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Class Variance Authority**: Component variant management
- **clsx**: Conditional className utility

### Development Tools
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast bundling for production builds
- **Replit Integration**: Development environment plugins and error overlay

### Utility Libraries
- **Zod**: Runtime type validation and schema parsing
- **date-fns**: Date manipulation and formatting utilities
- **nanoid**: Unique ID generation for entities

### Fonts and Assets
- **Google Fonts**: Inter, DM Sans, Fira Code, Geist Mono, and Architects Daughter fonts
- **Font Awesome**: Icon library for UI elements (referenced in components)