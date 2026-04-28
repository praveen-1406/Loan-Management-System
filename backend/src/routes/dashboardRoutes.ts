import express from 'express';
import { getDashboardData, updateLoanStatus, recordPayment } from '../controllers/dashboardController';
import { protect } from '../middlewares/authMiddleware';
import { authorize } from '../middlewares/rbacMiddleware';
import { UserRole } from '../models/User';

const router = express.Router();

router.get(
    '/', 
    protect, 
    authorize(UserRole.ADMIN, UserRole.SALES, UserRole.SANCTION, UserRole.DISBURSEMENT, UserRole.COLLECTION), 
    getDashboardData
);

router.patch(
    '/:loanId/status', 
    protect, 
    authorize(UserRole.ADMIN, UserRole.SANCTION, UserRole.DISBURSEMENT), 
    updateLoanStatus
);

router.post(
    '/:loanId/payment', 
    protect, 
    authorize(UserRole.ADMIN, UserRole.COLLECTION), 
    recordPayment
);

export default router;
