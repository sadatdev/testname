import { Request } from 'express';

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  emailVerified: boolean;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: User;
  session?: {
    id: string;
    userId: string;
    expiresAt: Date;
  };
}

export interface RoleCheckOptions {
  roles: string[];
}
