import { Response, NextFunction } from 'express';
import { fromNodeHeaders } from 'better-auth/node';
import { AuthRequest, User } from '../types';
import { auth } from '../lib/auth';
import { pool } from '../config/database';

export async function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers)
    });

    if (!session || !session.user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required'
      });
    }

    const client = await pool.connect();
    try {
      const userResult = await client.query(
        'SELECT id, email, name, role, email_verified, image, created_at, updated_at FROM users WHERE id = $1',
        [session.user.id]
      );

      if (userResult.rows.length === 0) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'User not found'
        });
      }

      const userData = userResult.rows[0];
      req.user = {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        role: userData.role,
        emailVerified: userData.email_verified,
        image: userData.image,
        createdAt: userData.created_at,
        updatedAt: userData.updated_at
      } as User;

      req.session = {
        id: session.session.id,
        userId: session.session.userId,
        expiresAt: session.session.expiresAt
      };

      next();
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid or expired session'
    });
  }
}
