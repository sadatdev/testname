import { Request } from 'express';
import { User } from '../../../shared/types';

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
