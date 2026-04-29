interface Props {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  paymentForm: { utr: string; amount: string; date: string };
  setPaymentForm: (form: any) => void;
}

export default function PaymentModal({ show, onClose, onSubmit, paymentForm, setPaymentForm }: Props) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md transform transition-all">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Record Payment</h2>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Bank UTR Number</label>
            <input 
              required 
              type="text" 
              placeholder="e.g. UTR987654321" 
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none" 
              value={paymentForm.utr} 
              onChange={e => setPaymentForm({ ...paymentForm, utr: e.target.value })} 
            />
            <p className="text-xs text-gray-500 mt-1">Must be unique for every payment.</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Amount Paid (₹)</label>
            <input 
              required 
              type="number" 
              placeholder="5000" 
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none" 
              value={paymentForm.amount} 
              onChange={e => setPaymentForm({ ...paymentForm, amount: e.target.value })} 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Date of Transfer</label>
            <input 
              required 
              type="date" 
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none" 
              value={paymentForm.date} 
              onChange={e => setPaymentForm({ ...paymentForm, date: e.target.value })} 
            />
          </div>
          <div className="flex justify-end gap-3 mt-8">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-5 py-2.5 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-5 py-2.5 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors shadow-sm"
            >
              Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
