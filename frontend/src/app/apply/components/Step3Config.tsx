import React from "react";

interface Props {
  loanConfig: {
    loanAmount: number;
    tenureDays: number;
  };
  setLoanConfig: (config: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
  loading: boolean;
  simpleInterest: number;
  totalRepayment: number;
}

export default function Step3Config({ loanConfig, setLoanConfig, onSubmit, onBack, loading, simpleInterest, totalRepayment }: Props) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold mb-2">Loan Configuration</h2>
      
      <div className="bg-blue-50 p-6 rounded-xl mb-6">
        <h3 className="font-semibold text-blue-900 mb-4">Live Calculation</h3>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-blue-700">Principal:</span>
          <span className="font-bold">₹{loanConfig.loanAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-blue-700">Interest (12% p.a.):</span>
          <span className="font-bold">₹{simpleInterest.toFixed(0).toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-lg mt-4 pt-4 border-t border-blue-200">
          <span className="text-blue-900 font-bold">Total Repayment:</span>
          <span className="text-blue-900 font-bold">₹{totalRepayment.toFixed(0).toLocaleString()}</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount: ₹{loanConfig.loanAmount.toLocaleString()}</label>
        <input
          type="range"
          min="50000"
          max="500000"
          step="10000"
          className="w-full"
          value={loanConfig.loanAmount}
          onChange={(e) => setLoanConfig({ ...loanConfig, loanAmount: Number(e.target.value) })}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>₹50K</span>
          <span>₹5L</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 mt-6">Tenure: {loanConfig.tenureDays} Days</label>
        <input
          type="range"
          min="30"
          max="365"
          step="5"
          className="w-full"
          value={loanConfig.tenureDays}
          onChange={(e) => setLoanConfig({ ...loanConfig, tenureDays: Number(e.target.value) })}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>30 Days</span>
          <span>365 Days</span>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button type="button" onClick={onBack} className="w-1/3 border border-gray-300 p-3 rounded-lg hover:bg-gray-50">Back</button>
        <button type="submit" disabled={loading} className="w-2/3 bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:bg-green-400">
          {loading ? "Applying..." : "Apply Now"}
        </button>
      </div>
    </form>
  );
}
