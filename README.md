# Full-Stack Authentication System

A secure, production-ready authentication system built with Next.js, Express.js, TypeScript, Better Auth, and PostgreSQL.

## 🚀 Features

- ✅ **Full TypeScript Support** - Both frontend and backend with proper type definitions
- ✅ **Better Auth Integration** - Modern authentication library with built-in security
- ✅ **Email/Password Authentication** - Traditional username/password login
- ✅ **Google OAuth** - Social authentication with Google (configurable)
- ✅ **Role-Based Access Control** - User and Admin roles with protected routes
- ✅ **PostgreSQL Database** - Shared database for authentication and user data
- ✅ **Express Middleware** - Authentication and role-checking middleware
- ✅ **Protected Routes** - Client-side and server-side route protection
- ✅ **Modern UI** - Tailwind CSS with responsive design

## 📁 Project Structure

```
├── backend/              # Express.js backend
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── lib/         # Better Auth configuration
│   │   ├── middleware/  # Auth & role middleware
│   │   ├── routes/      # API routes
│   │   ├── types/       # TypeScript types
│   │   └── index.ts     # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/            # Next.js frontend
│   ├── app/            # App router pages
│   │   ├── login/      # Login page
│   │   ├── register/   # Registration page
│   │   ├── dashboard/  # User dashboard
│   │   └── admin/      # Admin dashboard
│   ├── components/     # React components
│   ├── lib/            # Auth client & API client
│   ├── types/          # TypeScript types
│   ├── package.json
│   └── tsconfig.json
│
└── shared/             # Shared types between frontend/backend
    └── types/

```

## 🔧 Setup Instructions

### Prerequisites

- Node.js 20+
- PostgreSQL database

### Environment Variables

The following environment variables are automatically configured:
- `DATABASE_URL` - PostgreSQL connection string
- `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` - PostgreSQL credentials

Optional (for Google OAuth):
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` - Google OAuth client secret

### Installation

Dependencies are already installed. The project uses:

**Backend:**
- express
- better-auth
- pg (PostgreSQL)
- typescript
- cors, helmet (security)

**Frontend:**
- next (v16)
- better-auth (client)
- axios
- tailwindcss
- typescript

## 🚦 Running the Application

Both frontend and backend workflows are configured and running:

- **Backend**: http://localhost:3001
  - API endpoint: http://localhost:3001/api
  - Auth endpoint: http://localhost:3001/api/auth

- **Frontend**: http://localhost:5000 (main application)

## 📝 API Endpoints

### Authentication (Better Auth)
- `POST /api/auth/sign-up/email` - Register with email/password
- `POST /api/auth/sign-in/email` - Login with email/password
- `POST /api/auth/sign-in/social` - Login with Google
- `POST /api/auth/sign-out` - Logout

### Protected Routes (Require Authentication)
- `GET /api/user/profile` - Get user profile
- `GET /api/user/dashboard` - Get user dashboard data

### Admin Routes (Require Admin Role)
- `GET /api/admin/dashboard` - Get admin dashboard data
- `GET /api/admin/users` - List all users

## 🔐 Authentication Flow

1. **Registration**: Users can register with email/password or Google OAuth
2. **Login**: Users can login with credentials or Google
3. **Session Management**: Better Auth handles sessions with cookies
4. **Protected Routes**: Middleware checks authentication and roles
5. **Role-Based Access**: Admin users can access admin dashboard

## 🛡️ Middleware

### Authentication Middleware (`authMiddleware`)
Verifies session tokens and attaches user to request object.

```typescript
// Usage in routes
router.get('/protected', authMiddleware, (req, res) => {
  // req.user contains authenticated user
});
```

### Role Middleware (`requireRole`, `requireAdmin`, `requireUser`)
Checks user role before allowing access.

```typescript
// Require admin role
router.get('/admin', authMiddleware, requireAdmin, handler);

// Require user or admin role
router.get('/user', authMiddleware, requireUser, handler);
```

## 🎨 Frontend Pages

### Public Pages
- `/` - Landing page with feature showcase
- `/login` - Login page (email/password + Google OAuth)
- `/register` - Registration page

### Protected Pages (Require Authentication)
- `/dashboard` - User dashboard (accessible to all authenticated users)
- `/admin` - Admin dashboard (accessible only to admin role)

## 🗄️ Database Schema

The database includes the following tables:

- `users` - User accounts with role field
- `accounts` - OAuth provider accounts
- `sessions` - User sessions
- `verification_tokens` - Email verification tokens

## 🔒 Security Features

- ✅ Helmet.js for HTTP security headers
- ✅ CORS configuration for cross-origin requests
- ✅ Secure session management
- ✅ Password hashing (handled by Better Auth)
- ✅ CSRF protection (handled by Better Auth)
- ✅ SQL injection prevention (parameterized queries)

## 🚀 Adding Your First Admin User

To create an admin user, you can either:

1. **Via Database** - Update a user's role directly in PostgreSQL:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

2. **Via Registration** - Register normally, then update the role in the database

## 📚 Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Express.js, TypeScript, Better Auth
- **Database**: PostgreSQL
- **Authentication**: Better Auth
- **ORM**: Native PostgreSQL (pg)

## 🤝 Contributing

This is a template project. Feel free to modify and extend it for your needs.

## 📄 License

ISC
