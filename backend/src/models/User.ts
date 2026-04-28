import mongoose, { Document, Schema } from 'mongoose';

export enum UserRole {
    ADMIN = 'Admin',
    SALES = 'Sales',
    SANCTION = 'Sanction',
    DISBURSEMENT = 'Disbursement',
    COLLECTION = 'Collection',
    BORROWER = 'Borrower',
}

export interface IUser extends Document {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
}

const UserSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        passwordHash: { type: String, required: true },
        role: {
            type: String,
            enum: Object.values(UserRole),
            default: UserRole.BORROWER
        },
    },
    { timestamps: true }
)

export default mongoose.model<IUser>('User', UserSchema);
