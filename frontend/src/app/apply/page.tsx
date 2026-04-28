"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Step1PersonalDetails from "./components/Step1PersonalDetails";
import Step2Upload from "./components/Step2Upload";
import Step3Config from "./components/Step3Config";

export default function ApplyPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
    }
  }, [router]);

  // --- SUBMIT STEP 1: BRE CHECK ---
  const handleEligibilitySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/borrower/check-eligibility",
        personalDetails,
        { headers: { Authorization: `Bearer ${token}` } }
      );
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
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("pan", personalDetails.pan);
      formData.append("dob", personalDetails.dob);
      formData.append("monthlySalary", personalDetails.monthlySalary);
      formData.append("employmentMode", personalDetails.employmentMode);
      formData.append("loanAmount", loanConfig.loanAmount.toString());
      formData.append("tenureDays", loanConfig.tenureDays.toString());
      if (salarySlip) formData.append("salarySlip", salarySlip);

      await axios.post("http://localhost:5000/api/borrower/apply", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Loan Application Submitted Successfully!");
      router.push("/dashboard"); 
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

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        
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
