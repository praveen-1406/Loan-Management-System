import { Response } from 'express';
import { AuthRequest } from '../middlewares/authMiddleware';
import Loan, { LoanStatus } from '../models/Loan';

const calculateAge = (dob: Date | string): number => {
    const diff = Date.now() - new Date(dob).getTime();
    const ageDate = new Date(diff);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
};

// STEP 2: BRE Eligibility Check
export const checkEligibility = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { pan, dob, monthlySalary, employmentMode } = req.body;

        const age = calculateAge(dob);
        if (age < 23 || age > 50) {
            res.status(400).json({ message: 'BRE Rejected: Age must be between 23 and 50' });
            return;
        }

        if (Number(monthlySalary) < 25000) {
            res.status(400).json({ message: 'BRE Rejected: Salary must be at least ₹25,000 per month' });
            return;
        }

        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        if (!panRegex.test(pan)) {
            res.status(400).json({ message: 'BRE Rejected: Invalid PAN format' });
            return;
        }

        if (employmentMode === 'Unemployed') {
            res.status(400).json({ message: 'BRE Rejected: Applicant cannot be Unemployed' });
            return;
        }

        res.status(200).json({ message: 'BRE Passed: Applicant is eligible' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error during BRE check', error });
    }
};

// STEP 4: Final Loan Application & Upload
export const applyForLoan = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { pan, dob, monthlySalary, employmentMode, loanAmount, tenureDays } = req.body;
        const salarySlipUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

        if (!salarySlipUrl) {
            res.status(400).json({ message: 'Salary slip is required' });
            return;
        }

        // Loan Math 
        const principal = Number(loanAmount);
        const tenure = Number(tenureDays);
        const interestRate = 12; // 12% fixed p.a.

        // SI = (P × R × T) / (365 × 100)
        const simpleInterest = (principal * interestRate * tenure) / (365 * 100);
        const totalRepayment = principal + simpleInterest;

        // Create Loan 
        const loan = await Loan.create({
            borrower: req.user?._id,
            pan,
            dob,
            monthlySalary,
            employmentMode,
            salarySlipUrl,
            loanAmount: principal,
            tenureDays: tenure,
            interestRate,
            totalRepayment,
            outstandingBalance: totalRepayment,
            status: LoanStatus.PENDING,
        });

        res.status(201).json({ message: 'Loan Application Submitted Successfully', loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getMyLoan = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const loan = await Loan.findOne({ borrower: req.user?._id });
        if (!loan) {
            res.status(404).json({ message: 'No active loan application found.' });
            return;
        }
        res.json({ loan });
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching your loan status.' });
    }
};
