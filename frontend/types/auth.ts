export type UserRole = 'user' | 'admin';

export interface ExtendedUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

declare module 'better-auth/react' {
  interface Session {
    user: ExtendedUser;
  }
}
