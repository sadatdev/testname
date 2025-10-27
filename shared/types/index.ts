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

export interface Session {
  id: string;
  userId: string;
  expiresAt: Date;
  token: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
}
