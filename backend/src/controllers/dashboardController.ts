import { Response } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware';
import User, { UserRole } from '../models/User';
import Loan, { LoanStatus } from '../models/Loan';
import Payment from '../models/Payment';

// 1. Fetch Data Based on Role
export const getDashboardData = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const role = req.user?.role;

        if (role === UserRole.SALES) {
            // Sales sees Users who signed up as Borrower but haven't applied yet (Leads)
            const allBorrowers = await User.find({ role: UserRole.BORROWER }).select('-password');
            const loans = await Loan.find().select('borrower');
            const appliedBorrowerIds = loans.map(l => l.borrower.toString());
            
            const leads = allBorrowers.filter(b => !appliedBorrowerIds.includes(b._id.toString()));
            res.json({ module: 'Sales', data: leads });
        
        } else if (role === UserRole.SANCTION) {
            // Sanction sees Pending loans
            const loans = await Loan.find({ status: LoanStatus.PENDING }).populate('borrower', 'name email');
            res.json({ module: 'Sanction', data: loans });
        
        } else if (role === UserRole.DISBURSEMENT) {
            // Disbursement sees Approved loans
            const loans = await Loan.find({ status: LoanStatus.APPROVED }).populate('borrower', 'name email');
            res.json({ module: 'Disbursement', data: loans });
        
        } else if (role === UserRole.COLLECTION) {
            // Collection sees Disbursed loans
            const loans = await Loan.find({ status: LoanStatus.DISBURSED }).populate('borrower', 'name email');
            res.json({ module: 'Collection', data: loans });
        
        } else if (role === UserRole.ADMIN) {
            // Admin sees EVERYTHING
            const loans = await Loan.find().populate('borrower', 'name email');
            res.json({ module: 'Admin', data: loans });
        } else {
            res.status(403).json({ message: 'Access Denied' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching dashboard data' });
    }
};

// 2. Update Loan Status (Approve/Reject/Disburse)
export const updateLoanStatus = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { loanId } = req.params;
        const { status } = req.body; // Approved, Rejected, Disbursed

        const loan = await Loan.findByIdAndUpdate(loanId, { status }, { returnDocument: 'after' });
        if (!loan) {
            res.status(404).json({ message: 'Loan not found' });
            return;
        }

        res.json({ message: `Loan successfully marked as ${status}`, loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error updating loan status' });
    }
};

// 3. Record Payment (Collection Module)
export const recordPayment = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { loanId } = req.params;
        const { utr, amount, date } = req.body;

        const loan = await Loan.findById(loanId);
        if (!loan) {
            res.status(404).json({ message: 'Loan not found' });
            return;
        }

        // Check if UTR is unique
        const existingPayment = await Payment.findOne({ utr });
        if (existingPayment) {
            res.status(400).json({ message: 'Duplicate UTR! Payment already recorded.' });
            return;
        }

        // Save Payment
        await Payment.create({ loan: loan._id, utr, amount, date });

        // Deduct from Outstanding Balance
        loan.outstandingBalance -= Number(amount);

        // Auto-close if balance is zero or less
        if (loan.outstandingBalance <= 0) {
            loan.outstandingBalance = 0;
            loan.status = LoanStatus.CLOSED;
        }

        await loan.save();

        res.json({ message: 'Payment recorded successfully', loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error recording payment' });
    }
};
