interface Props {
  data: any[];
  role: string | null;
  onUpdateStatus: (loanId: string, status: string) => void;
  onOpenPaymentModal: (loanId: string) => void;
}

export default function DashboardTable({ data, role, onUpdateStatus, onOpenPaymentModal }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="p-4 font-semibold text-gray-600 uppercase text-xs tracking-wider">Applicant Name</th>
            <th className="p-4 font-semibold text-gray-600 uppercase text-xs tracking-wider">Status</th>
            <th className="p-4 font-semibold text-gray-600 uppercase text-xs tracking-wider">Financial Details</th>
            <th className="p-4 font-semibold text-gray-600 uppercase text-xs tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <td className="p-4">
                <div className="font-medium text-gray-900">
                  {role === "Sales" ? item.name : item.borrower?.name || "Unknown"}
                </div>
                <div className="text-sm text-gray-500">
                  {role === "Sales" ? item.email : item.borrower?.email}
                </div>
              </td>

              <td className="p-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium 
                  ${item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                  item.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  item.status === 'Disbursed' ? 'bg-blue-100 text-blue-800' :
                  item.status === 'Closed' ? 'bg-gray-100 text-gray-800' :
                  'bg-purple-100 text-purple-800'}`}>
                  {role === "Sales" ? "Lead (Not Applied)" : item.status}
                </span>
              </td>

              <td className="p-4 text-sm text-gray-600">
                {role !== "Sales" ? (
                  <div className="space-y-1">
                    <div><span className="font-medium">Principal:</span> ₹{item.loanAmount}</div>
                    <div><span className="font-medium">Outstanding:</span> <span className={item.outstandingBalance <= 0 ? "text-green-600 font-bold" : "text-red-600 font-medium"}>₹{item.outstandingBalance}</span></div>
                    {item.salarySlipUrl && (
                      <a href={`${process.env.NEXT_PUBLIC_BACKEND_URL}${item.salarySlipUrl}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 mt-1">
                        View Salary Slip ↗
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="text-gray-400 italic">No application data yet</span>
                )}
              </td>

              <td className="p-4">
                {role === "Sanction" && item.status === "Pending" && (
                  <div className="flex gap-2">
                    <button onClick={() => onUpdateStatus(item._id, "Approved")} className="bg-green-500 text-white px-3 py-1.5 rounded-lg hover:bg-green-600 font-medium text-sm transition-colors">Approve</button>
                    <button onClick={() => onUpdateStatus(item._id, "Rejected")} className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 font-medium text-sm transition-colors">Reject</button>
                  </div>
                )}

                {role === "Disbursement" && item.status === "Approved" && (
                  <button onClick={() => onUpdateStatus(item._id, "Disbursed")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium text-sm transition-colors shadow-sm">Release Funds</button>
                )}

                {role === "Collection" && item.status === "Disbursed" && (
                  <button onClick={() => onOpenPaymentModal(item._id)} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 font-medium text-sm transition-colors shadow-sm">Record Payment</button>
                )}

                {role === "Sales" && (
                  <button className="border border-gray-300 text-gray-700 px-4 py-1.5 rounded-lg hover:bg-gray-100 font-medium text-sm transition-colors">Call Lead</button>
                )}

                {role === "Admin" && (
                  <span className="text-gray-400 italic text-sm">View Only</span>
                )}

                {item.status === 'Closed' && <span className="text-green-600 font-medium text-sm">Loan Closed</span>}
              </td>
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td colSpan={4} className="p-12 text-center text-gray-500">
                <div className="text-lg font-medium mb-1">No pending tasks!</div>
                <div className="text-sm">There is no data available for the {role} module at the moment.</div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
