import mongoose, { Document, Schema } from 'mongoose';

export interface IPayment extends Document {
    loan: mongoose.Types.ObjectId;
    utr: string;
    amount: number;
    date: Date;
}

const PaymentSchema: Schema = new Schema(
    {
        loan: { type: Schema.Types.ObjectId, ref: 'Loan', required: true },
        utr: { type: String, required: true, unique: true },
        amount: { type: Number, required: true },
        date: { type: Date, required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IPayment>('Payment', PaymentSchema);
