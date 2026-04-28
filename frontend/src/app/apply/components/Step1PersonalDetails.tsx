import React from "react";

interface Props {
  personalDetails: {
    pan: string;
    dob: string;
    monthlySalary: string;
    employmentMode: string;
  };
  setPersonalDetails: (details: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

export default function Step1PersonalDetails({ personalDetails, setPersonalDetails, onSubmit, loading }: Props) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <h2 className="text-2xl font-bold mb-6">Personal Details</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">PAN Card Number</label>
        <input
          type="text"
          required
          className="mt-1 block w-full border border-gray-300 rounded-lg p-2"
          placeholder="ABCDE1234F"
          value={personalDetails.pan}
          onChange={(e) => setPersonalDetails({ ...personalDetails, pan: e.target.value.toUpperCase() })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
        <input
          type="date"
          required
          className="mt-1 block w-full border border-gray-300 rounded-lg p-2"
          value={personalDetails.dob}
          onChange={(e) => setPersonalDetails({ ...personalDetails, dob: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Monthly Salary (₹)</label>
        <input
          type="number"
          required
          className="mt-1 block w-full border border-gray-300 rounded-lg p-2"
          value={personalDetails.monthlySalary}
          onChange={(e) => setPersonalDetails({ ...personalDetails, monthlySalary: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Employment Mode</label>
        <select
          className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white"
          value={personalDetails.employmentMode}
          onChange={(e) => setPersonalDetails({ ...personalDetails, employmentMode: e.target.value })}
        >
          <option value="Salaried">Salaried</option>
          <option value="Self-Employed">Self-Employed</option>
          <option value="Unemployed">Unemployed</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-3 rounded-lg mt-6 hover:bg-blue-700 disabled:bg-blue-400"
      >
        {loading ? "Checking Eligibility..." : "Next Step"}
      </button>
    </form>
  );
}
