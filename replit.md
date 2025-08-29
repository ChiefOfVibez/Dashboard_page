# Overview

CryptoTrade Pro is a cryptocurrency trading dashboard application that provides portfolio performance tracking and trading functionality. The application features both paper trading and live trading modes, allowing users to monitor their portfolios, place trades, and analyze their trading performance through comprehensive charts and statistics.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows a modern component-based architecture. Key design decisions include:

- **React with TypeScript**: Chosen for type safety and better development experience
- **Vite**: Used as the build tool for fast development and optimized production builds
- **Wouter**: Lightweight router for client-side navigation instead of React Router
- **shadcn/ui**: Component library built on Radix UI primitives for consistent, accessible UI components
- **TailwindCSS**: Utility-first CSS framework for rapid styling with a custom dark theme
- **React Query (TanStack Query)**: For server state management, caching, and API data fetching

## Backend Architecture
The backend uses Express.js with TypeScript in a simple REST API structure:

- **Express.js**: Web framework for handling HTTP requests and middleware
- **TypeScript**: For type safety across the entire application
- **In-memory Storage**: Currently uses a MemStorage class for data persistence (designed to be easily replaceable with database implementation)
- **RESTful API Design**: Standard REST endpoints for portfolios, trades, and market data

## Data Layer
The application uses Drizzle ORM with PostgreSQL for database operations:

- **Drizzle ORM**: Type-safe ORM for database operations with excellent TypeScript integration
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
- **Schema Definition**: Centralized schema definitions in the shared folder for both frontend and backend
- **Database Migrations**: Managed through Drizzle Kit for version control of schema changes

## State Management
- **React Query**: Handles server state, caching, and synchronization
- **Local Component State**: React useState for UI-specific state
- **No Global State Library**: Avoided Redux/Zustand as React Query handles most state needs

## Authentication & Authorization
Currently uses a default user system (DEFAULT_USER_ID) but the schema supports proper user authentication with username/password fields in the users table.

## UI/UX Design Patterns
- **Dark Theme**: Application forces dark mode for a modern trading interface aesthetic
- **Responsive Design**: Mobile-first approach using TailwindCSS breakpoints
- **Component Composition**: Leverages Radix UI primitives for accessibility
- **Chart Visualization**: Uses Recharts library for financial data visualization

## Development Tooling
- **ESBuild**: For fast server-side TypeScript compilation
- **Vite**: For client-side bundling and development server
- **Path Aliases**: Configured for clean imports (@, @shared, @assets)

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit and query builder

## UI Component Libraries
- **Radix UI**: Headless, accessible component primitives
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Lucide React**: Icon library for consistent iconography

## Data Visualization
- **Recharts**: React charting library built on D3.js for financial charts
- **Embla Carousel**: Touch-friendly carousel component

## Development Tools
- **TanStack React Query**: Server state management and data fetching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema validation
- **date-fns**: Modern date manipulation library

## Build & Development
- **Vite**: Frontend build tool and development server
- **ESBuild**: Fast TypeScript and JavaScript bundler for backend
- **PostCSS**: CSS processing with Autoprefixer
- **TailwindCSS**: Utility-first CSS framework

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express Session**: Session middleware for user authentication (prepared but not fully implemented)

The application is structured as a full-stack TypeScript application with clear separation between client, server, and shared code, making it maintainable and type-safe throughout the entire stack.