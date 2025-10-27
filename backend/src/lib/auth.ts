import { betterAuth } from 'better-auth';
import { pool } from '../config/database';

export const auth = betterAuth({
  database: {
    provider: 'postgres',
    type: 'postgres',
    connectionString: process.env.DATABASE_URL!
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      enabled: !!process.env.GOOGLE_CLIENT_ID
    }
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60
    }
  },
  trustedOrigins: [
    'http://localhost:3000',
    'http://localhost:5000',
    process.env.FRONTEND_URL || 'http://localhost:3000'
  ],
  advanced: {
    generateId: () => {
      return crypto.randomUUID();
    }
  }
});

export type Auth = typeof auth;
