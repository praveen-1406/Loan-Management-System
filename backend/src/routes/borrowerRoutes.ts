import express from 'express';
import multer from "multer";
import path from 'path';
import { applyForLoan, checkEligibility, getMyLoan } from '../controllers/borrowerController';
import { protect, AuthRequest } from '../middlewares/authMiddleware';
import { authorize } from '../middlewares/rbacMiddleware';
import { UserRole } from '../models/User';

const router = express.Router();

// Configure Multer Storage for Salary Slips
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    const authReq = req as AuthRequest;
    cb(null, `${authReq.user?._id}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter(req, file, cb) {
    const filetypes = /pdf|jpg|jpeg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Images and PDFs only!'));
    }
  },
});

router.post('/check-eligibility', protect, authorize(UserRole.BORROWER), checkEligibility);
router.post('/apply', protect, authorize(UserRole.BORROWER), upload.single('salarySlip'), applyForLoan);
router.get('/my-loan', protect, authorize(UserRole.BORROWER), getMyLoan);

export default router;
