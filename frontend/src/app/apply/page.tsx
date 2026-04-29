"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import Step1PersonalDetails from "./components/Step1PersonalDetails";
import Step2Upload from "./components/Step2Upload";
import Step3Config from "./components/Step3Config";

export default function ApplyPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [existingLoan, setExistingLoan] = useState<any>(null);
  const [checkingLoan, setCheckingLoan] = useState(true);

  // Step 1 State (Personal Details)
  const [personalDetails, setPersonalDetails] = useState({
    pan: "",
    dob: "",
    monthlySalary: "",
    employmentMode: "Salaried",
  });

  // Step 2 State (Upload)
  const [salarySlip, setSalarySlip] = useState<File | null>(null);

  // Step 3 State (Config)
  const [loanConfig, setLoanConfig] = useState({
    loanAmount: 50000,
    tenureDays: 30,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    // Check if borrower already has an active loan application
    const fetchLoan = async () => {
      try {
        const res = await api.get("/borrower/my-loan");
        if (res.data && res.data.loan) {
          setExistingLoan(res.data.loan);
        }
      } catch (err: any) {
        // 404 means no loan found, which is fine, they can apply.
      } finally {
        setCheckingLoan(false);
      }
    };

    fetchLoan();
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  // --- SUBMIT STEP 1: BRE CHECK ---
  const handleEligibilitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/borrower/check-eligibility", personalDetails);
      setStep(2); // Passed BRE! Move to upload
    } catch (err: any) {
      setError(err.response?.data?.message || "Eligibility check failed");
    } finally {
      setLoading(false);
    }
  };

  // --- SUBMIT STEP 2: UPLOAD ---
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!salarySlip) {
      setError("Please select a file to upload");
      return;
    }
    setError("");
    setStep(3); // Move to config
  };

  // --- SUBMIT STEP 3: FINAL APPLY ---
  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("pan", personalDetails.pan);
      formData.append("dob", personalDetails.dob);
      formData.append("monthlySalary", personalDetails.monthlySalary);
      formData.append("employmentMode", personalDetails.employmentMode);
      formData.append("loanAmount", loanConfig.loanAmount.toString());
      formData.append("tenureDays", loanConfig.tenureDays.toString());
      if (salarySlip) formData.append("salarySlip", salarySlip);

      const response = await api.post("/borrower/apply", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Loan Application Submitted Successfully!");
      setExistingLoan(response.data.loan); // Show tracker instantly
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to submit application");
    } finally {
      setLoading(false);
    }
  };

  // Live Math Calculation
  const interestRate = 12;
  const simpleInterest = (loanConfig.loanAmount * interestRate * loanConfig.tenureDays) / (365 * 100);
  const totalRepayment = loanConfig.loanAmount + simpleInterest;

  if (checkingLoan) {
    return <div className="min-h-screen bg-gray-50 flex justify-center items-center text-gray-500 font-medium">Checking application status...</div>;
  }

  // If borrower already applied, show the Loan Tracker
  if (existingLoan) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Loan Tracker</h2>
            <button onClick={handleLogout} className="text-red-600 hover:text-red-800 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors">
              Logout
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-blue-900">Current Status:</h3>
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold tracking-wide
                  ${existingLoan.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                  existingLoan.status === 'Approved' ? 'bg-green-200 text-green-800' :
                  existingLoan.status === 'Disbursed' ? 'bg-blue-200 text-blue-800' :
                  existingLoan.status === 'Closed' ? 'bg-gray-200 text-gray-800' :
                  'bg-purple-200 text-purple-800'}`}
              >
                {existingLoan.status.toUpperCase()}
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between border-b border-blue-200 pb-3">
                <span className="text-blue-800 font-medium">Principal Amount</span>
                <span className="font-bold text-gray-900">₹{existingLoan.loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-b border-blue-200 pb-3">
                <span className="text-blue-800 font-medium">Total Repayment</span>
                <span className="font-bold text-gray-900">₹{existingLoan.totalRepayment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-2 items-center">
                <span className="text-blue-900 font-bold text-lg">Outstanding Balance</span>
                <span className={`font-bold text-2xl ${existingLoan.outstandingBalance <= 0 ? "text-green-600" : "text-blue-600"}`}>
                  ₹{existingLoan.outstandingBalance.toLocaleString()}
                </span>
              </div>
            </div>
            
            {existingLoan.status === "Closed" && (
              <div className="mt-8 bg-green-100 border border-green-200 text-green-800 p-4 rounded-lg font-medium text-center">
                🎉 Congratulations! Your loan has been fully paid off.
              </div>
            )}
            {existingLoan.status === "Disbursed" && (
              <div className="mt-8 text-sm text-blue-800 text-center font-medium opacity-80">
                Your loan has been disbursed! Please coordinate with the Collections team for your EMI schedule.
              </div>
            )}
             {existingLoan.status === "Pending" && (
              <div className="mt-8 text-sm text-blue-800 text-center font-medium opacity-80">
                Your application is currently being reviewed by the Sanction team.
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Otherwise, show the Application Form
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        
        {/* Application Header */}
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-900">Apply for a Loan</h2>
          <button onClick={handleLogout} className="text-red-600 hover:text-red-800 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors">
            Logout
          </button>
        </div>

        {/* Progress Tracker */}
        <div className="flex justify-between mb-8 border-b pb-4">
          <div className={`font-semibold ${step >= 1 ? "text-blue-600" : "text-gray-400"}`}>1. Personal Details</div>
          <div className={`font-semibold ${step >= 2 ? "text-blue-600" : "text-gray-400"}`}>2. Upload Slip</div>
          <div className={`font-semibold ${step >= 3 ? "text-blue-600" : "text-gray-400"}`}>3. Config & Apply</div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        {/* --- STEP RENDERER --- */}
        {step === 1 && (
          <Step1PersonalDetails 
            personalDetails={personalDetails} 
            setPersonalDetails={setPersonalDetails} 
            onSubmit={handleEligibilitySubmit} 
            loading={loading} 
          />
        )}

        {step === 2 && (
          <Step2Upload 
            salarySlip={salarySlip}
            setSalarySlip={setSalarySlip} 
            onSubmit={handleUploadSubmit} 
            onBack={() => setStep(1)} 
          />
        )}

        {step === 3 && (
          <Step3Config 
            loanConfig={loanConfig} 
            setLoanConfig={setLoanConfig} 
            onSubmit={handleFinalSubmit} 
            onBack={() => setStep(2)} 
            loading={loading} 
            simpleInterest={simpleInterest} 
            totalRepayment={totalRepayment} 
          />
        )}

      </div>
    </div>
  );
}
