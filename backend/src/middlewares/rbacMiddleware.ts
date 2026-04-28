import { Response, NextFunction } from 'express';
import { AuthRequest } from './authMiddleware';
import { UserRole } from '../models/User';

export const authorize = (...roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    if (req.user.role !== UserRole.ADMIN && !roles.includes(req.user.role as UserRole)) {
      res.status(403).json({ message: `Role (${req.user.role}) is not authorized to access this resource` });
      return;
    }

    next();
  };
};
