# Full-Stack Authentication Project

## Project Overview
A comprehensive full-stack authentication system built with Next.js, Express.js, TypeScript, Better Auth, and PostgreSQL. The project implements secure user authentication with email/password and Google OAuth, role-based access control, and protected routes.

## Current State
**Status**: Fully Working ✅ (October 27, 2025)

Both frontend and backend are running and fully functional:
- Backend server: Running on port 3001
- Frontend application: Running on port 5000
- Database: PostgreSQL initialized with proper schema
- Authentication: Better Auth fully configured and tested
- All features tested and working correctly

## Project Architecture

### Backend (Express.js)
- **Location**: `/backend`
- **Port**: 3001
- **Technology**: Express.js + TypeScript
- **Authentication**: Better Auth library
- **Database**: PostgreSQL (shared with frontend)

**Key Components**:
- `/src/config/database.ts` - PostgreSQL connection and schema initialization
- `/src/lib/auth.ts` - Better Auth configuration
- `/src/middleware/auth.middleware.ts` - Session verification middleware
- `/src/middleware/role.middleware.ts` - Role-based authorization middleware
- `/src/routes/api.routes.ts` - Protected API endpoints
- `/src/index.ts` - Express server entry point

### Frontend (Next.js)
- **Location**: `/frontend`
- **Port**: 5000 (accessible to users)
- **Technology**: Next.js 16 App Router + TypeScript
- **UI**: Tailwind CSS
- **State Management**: Better Auth React hooks

**Key Components**:
- `/app/page.tsx` - Landing page
- `/app/login/page.tsx` - Login page (email/password + Google OAuth)
- `/app/register/page.tsx` - Registration page
- `/app/dashboard/page.tsx` - Protected user dashboard
- `/app/admin/page.tsx` - Protected admin dashboard
- `/components/AuthProvider.tsx` - Auth state provider and route protection
- `/lib/auth-client.ts` - Better Auth React client
- `/lib/api-client.ts` - Axios API client with auth headers

### Database Schema
Tables automatically created by Better Auth:
- `users` - User accounts (extended with `role` field)
- `accounts` - OAuth provider accounts
- `sessions` - Active user sessions
- `verification_tokens` - Email verification tokens

## Features Implemented

### ✅ Authentication
- Email/password registration and login
- Google OAuth (configurable with client ID/secret)
- Session management with secure cookies
- Automatic session refresh

### ✅ Authorization
- User role field in database (`user` | `admin`)
- Express middleware for authentication checking
- Express middleware for role-based access control
- Client-side route protection with AuthProvider
- Server-side API route protection

### ✅ Protected Pages
- `/dashboard` - Accessible to all authenticated users
- `/admin` - Accessible only to users with admin role
- Automatic redirect to login for unauthenticated users
- Access denied page for insufficient permissions

### ✅ Type Safety
- Full TypeScript implementation
- Shared types between frontend and backend
- Type-safe API client
- Proper type definitions for all components

## Recent Changes (October 27, 2025)

### Initial Setup
1. Initial project setup with Next.js and Express.js
2. Configured Better Auth with PostgreSQL
3. Created database schema with role field
4. Implemented authentication and role-checking middleware
5. Built authentication pages (login, register)
6. Created protected dashboards for users and admins
7. Configured workflows for both backend (port 3001) and frontend (port 5000)

### Critical Bug Fixes (October 27, 2025)
8. **Fixed port mismatch bug**: Frontend clients were using port 4000 instead of 3001
9. **Fixed Better Auth Express integration**: Changed from `auth.handler` to `toNodeHandler(auth)` for Express compatibility
10. **Fixed table name mismatch**: Configured Better Auth to use plural table names ("users", "sessions", etc.) with custom field mappings
11. **Fixed authentication middleware**: Updated to use `fromNodeHeaders` for Express compatibility
12. **Added custom role field**: Configured Better Auth's `additionalFields` to include the role field
13. Fixed all TypeScript/LSP errors
14. Tested complete authentication flow (register → login → protected routes → admin access)
15. Created comprehensive documentation

## User Preferences
- **Language**: TypeScript for both frontend and backend
- **Auth Library**: Better Auth (modern alternative to NextAuth)
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS
- **Code Style**: Clean, type-safe, production-ready code

## How to Use

### Testing Authentication Flow
1. Go to the homepage (port 5000)
2. Click "Create Account" to register
3. Fill in email, name, and password
4. Login with credentials
5. Access the user dashboard

### Creating an Admin User
To test admin functionality, update a user's role in the database:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

### Google OAuth Setup (Optional)
To enable Google login, add these environment secrets:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

## Development Notes

### Workflows
- **Backend**: `cd backend && npm run dev` (port 3001)
- **Frontend**: `cd frontend && npm run dev` (port 5000)

### Important Ports
- Frontend must run on port 5000 (only externally accessible port)
- Backend runs on port 3001 (internal communication)

### Better Auth Configuration
- Database: PostgreSQL pool instance (not connection string object)
- Session: 7 days expiry, 1 day update age
- Trusted origins: localhost:3000, localhost:5000
- Cookie-based session management

## Future Enhancements
- Email verification flow
- Password reset functionality
- Two-factor authentication (2FA)
- Admin panel for user management
- Audit logging
- Rate limiting on auth endpoints
- Profile management with avatar uploads

## Dependencies

### Backend
- express, better-auth, pg, typescript
- cors, helmet (security)
- dotenv, bcryptjs, zod

### Frontend
- next, react, better-auth
- axios, zod, tailwindcss
- typescript

## Security Features
- Helmet.js HTTP security headers
- CORS configured for allowed origins
- Secure session cookies
- Password hashing (Better Auth)
- CSRF protection (Better Auth)
- Parameterized SQL queries
- Role-based access control

## Project Status
✅ All core features implemented
✅ Both workflows running without errors
✅ Database schema initialized
✅ Authentication flow tested
✅ Type safety verified (no LSP errors)
✅ Documentation complete

Ready for user testing and customization!
