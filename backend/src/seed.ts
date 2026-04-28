import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User, { UserRole } from './models/User';
import { connectDB } from './config/db';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();
        await User.deleteMany(); // Clear existing users to prevent duplicates

        const salt = await bcrypt.genSalt(10);
        const defaultPassword = await bcrypt.hash('password123', salt);

        const users = [
            { name: 'System Admin', email: 'admin@lms.com', passwordHash: defaultPassword, role: UserRole.ADMIN },
            { name: 'Sales Executive', email: 'sales@lms.com', passwordHash: defaultPassword, role: UserRole.SALES },
            { name: 'Sanction Executive', email: 'sanction@lms.com', passwordHash: defaultPassword, role: UserRole.SANCTION },
            { name: 'Disbursement Exec', email: 'disbursement@lms.com', passwordHash: defaultPassword, role: UserRole.DISBURSEMENT },
            { name: 'Collection Exec', email: 'collection@lms.com', passwordHash: defaultPassword, role: UserRole.COLLECTION },
            { name: 'Test Borrower', email: 'borrower@lms.com', passwordHash: defaultPassword, role: UserRole.BORROWER },
        ];

        await User.insertMany(users);
        console.log('Database Seeded Successfully! Evaluator accounts created.');
        process.exit();
    } catch (error) {
        console.error(`Error Seeding Data: ${error}`);
        process.exit(1);
    }
};

seedData();
