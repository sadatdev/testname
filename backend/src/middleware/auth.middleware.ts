import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { auth } from '../lib/auth';
import { pool } from '../config/database';

export async function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;
    const cookieToken = req.cookies?.['better-auth.session_token'];
    
    const token = authHeader?.replace('Bearer ', '') || cookieToken;

    if (!token) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'No authentication token provided'
      });
    }

    const client = await pool.connect();
    try {
      const sessionResult = await client.query(
        'SELECT s.*, u.* FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.token = $1 AND s.expires_at > NOW()',
        [token]
      );

      if (sessionResult.rows.length === 0) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Invalid or expired session'
        });
      }

      const session = sessionResult.rows[0];
      
      req.user = {
        id: session.user_id,
        email: session.email,
        name: session.name,
        role: session.role,
        emailVerified: session.email_verified,
        image: session.image,
        createdAt: session.created_at,
        updatedAt: session.updated_at
      };

      req.session = {
        id: session.id,
        userId: session.user_id,
        expiresAt: session.expires_at
      };

      next();
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Authentication failed'
    });
  }
}
