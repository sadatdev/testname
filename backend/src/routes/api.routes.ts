import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireAdmin, requireUser } from '../middleware/role.middleware';
import { AuthRequest } from '../types';

const router = express.Router();

router.get('/user/profile', authMiddleware, requireUser, (req: AuthRequest, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

router.get('/user/dashboard', authMiddleware, requireUser, (req: AuthRequest, res) => {
  res.json({
    success: true,
    message: 'Welcome to your user dashboard',
    user: req.user
  });
});

router.get('/admin/dashboard', authMiddleware, requireAdmin, (req: AuthRequest, res) => {
  res.json({
    success: true,
    message: 'Welcome to admin dashboard',
    user: req.user
  });
});

router.get('/admin/users', authMiddleware, requireAdmin, (req: AuthRequest, res) => {
  res.json({
    success: true,
    message: 'List of all users',
    user: req.user
  });
});

export default router;
