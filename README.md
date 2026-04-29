# Full-Stack Loan Management System (LMS)

A comprehensive platform designed to handle the entire lifecycle of a loan, from borrower application and automated eligibility checking to executive approval, fund disbursement, and payment collection.

# [Live Link](https://loan-management-system-three.vercel.app)

# [Walkthrough Video](https://drive.google.com/file/d/11Z5SPt9m7HdJwblQ2yq6od8bLB1uhCRq/view?usp=sharing)

## Tech Stack
- **Frontend:** Next.js (App Router), React, Tailwind CSS (v4), Axios
- **Backend:** Node.js, Express.js, TypeScript, Mongoose
- **Database:** MongoDB Atlas
- **Security:** JWT Authentication, Role-Based Access Control (RBAC)
- **File Uploads:** Multer

## Folder Structure
- `/frontend`: Next.js web application
- `/backend`: Node.js Express server

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/praveen-1406/Loan-Management-System
cd LMS
```

### 2. Backend Setup
```bash
cd backend
npm install
```
- Create a `.env` file in the `backend/` directory using `.env.example` as a reference.
- Add your `MONGO_URI` and a secure `JWT_SECRET`.
- Seed the database with the required executive accounts:
```bash
npm run seed
```
- Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal.
```bash
cd frontend
npm install
```
- Create a `.env.local` file in the `frontend/` directory using `.env.example` as a reference.
- Start the frontend server:
```bash
npm run dev
```

---

## Default Seeded Accounts for Testing
After running `npm run seed` in the backend, the following accounts are automatically created. All accounts share the same default password.

**Password for all accounts:** `password123`

| Role | Email | Access Rights |
| :--- | :--- | :--- |
| **System Admin** | `admin@lms.com` | Full read-only access to all modules. |
| **Sales Executive** | `sales@lms.com` | Can view 'Leads' (registered Borrowers who haven't applied). |
| **Sanction Executive**| `sanction@lms.com` | Can view `Pending` loans, evaluate them, and Approve/Reject. |
| **Disbursement Exec** | `disbursement@lms.com`| Can view `Approved` loans and release funds. |
| **Collection Exec** | `collection@lms.com` | Can view `Disbursed` loans and record payments. |
| **Test Borrower** | `borrower@lms.com` | Standard applicant portal access. |

To test the full lifecycle:
1. Log in as a Borrower and apply.
2. Log in as Sanction to Approve.
3. Log in as Disbursement to Release Funds.
4. Log in as Collection to Record a Payment.
