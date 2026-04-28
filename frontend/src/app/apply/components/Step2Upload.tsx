import React from "react";
import { Upload, FileCheck } from "lucide-react";

interface Props {
  salarySlip: File | null;
  setSalarySlip: (file: File | null) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}

export default function Step2Upload({ salarySlip, setSalarySlip, onSubmit, onBack }: Props) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 text-center">
      <h2 className="text-2xl font-bold mb-6">Upload Salary Slip</h2>

      <div className={`relative border-2 border-dashed rounded-xl p-12 transition-colors cursor-pointer ${salarySlip ? "border-green-400 bg-green-50" : "border-blue-300 bg-blue-50 hover:bg-blue-100"}`}>
        <input
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={(e) => setSalarySlip(e.target.files ? e.target.files[0] : null)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center justify-center pointer-events-none">
          {salarySlip ? (
            <>
              <FileCheck className="h-12 w-12 text-green-500 mb-3" />
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium inline-block shadow-sm">
                Selected: {salarySlip.name}
              </div>
              <p className="text-green-600 mt-2 text-sm">Click here to change file</p>
            </>
          ) : (
            <>
              <Upload className="h-12 w-12 text-blue-500 mb-3" />
              <p className="text-gray-800 font-medium text-lg">Click to select or drag and drop</p>
              <p className="text-gray-500 mt-2 text-sm">Accepts PDF, JPG, PNG (Max 5MB)</p>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <button type="button" onClick={onBack} className="w-1/3 border border-gray-300 p-3 rounded-lg hover:bg-gray-50 font-medium">Back</button>
        <button type="submit" className="w-2/3 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 font-medium">Next Step</button>
      </div>
    </form>
  );
}
