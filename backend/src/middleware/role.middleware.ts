import { Response, NextFunction } from 'express';
import { AuthRequest, RoleCheckOptions } from '../types';

export function requireRole(options: RoleCheckOptions) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required'
      });
    }

    if (!options.roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Access denied. Required role: ${options.roles.join(' or ')}`
      });
    }

    next();
  };
}

export const requireAdmin = requireRole({ roles: ['admin'] });

export const requireUser = requireRole({ roles: ['user', 'admin'] });
