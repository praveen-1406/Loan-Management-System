import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './User';

export enum LoanStatus {
    PENDING = 'Pending',       // Borrower applied
    APPROVED = 'Approved',     // Sanction approved
    REJECTED = 'Rejected',     // Sanction rejected or BRE failed
    DISBURSED = 'Disbursed',   // Disbursement released funds
    CLOSED = 'Closed',         // Collection received full payment
}

export interface ILoan extends Document {
    borrower: mongoose.Types.ObjectId | IUser;

    // Personal Details
    pan: string;
    dob: Date;
    monthlySalary: number;
    employmentMode: 'Salaried' | 'Self-Employed' | 'Unemployed';
    salarySlipUrl?: string; // We'll store the uploaded file path here

    // Loan Config
    loanAmount: number;     // 50K - 5L
    tenureDays: number;     // 30 - 365
    interestRate: number;   // Fixed 12%

    // Math & Tracking
    totalRepayment: number;
    outstandingBalance: number;
    status: LoanStatus;
}

const LoanSchema: Schema = new Schema(
    {
        borrower: { type: Schema.Types.ObjectId, ref: 'User', required: true },

        pan: { type: String, required: true },
        dob: { type: Date, required: true },
        monthlySalary: { type: Number, required: true },
        employmentMode: { type: String, enum: ['Salaried', 'Self-Employed', 'Unemployed'], required: true },
        salarySlipUrl: { type: String },

        loanAmount: { type: Number, required: true },
        tenureDays: { type: Number, required: true },
        interestRate: { type: Number, default: 12 },

        totalRepayment: { type: Number, required: true },
        outstandingBalance: { type: Number, required: true },

        status: { type: String, enum: Object.values(LoanStatus), default: LoanStatus.PENDING },
    },
    { timestamps: true }
);

export default mongoose.model<ILoan>('Loan', LoanSchema);
