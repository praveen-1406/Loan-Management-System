"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import DashboardHeader from "./components/DashboardHeader";
import DashboardTable from "./components/DashboardTable";
import PaymentModal from "./components/PaymentModal";

export default function DashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // State for the Collection Payment Modal
  const [paymentModal, setPaymentModal] = useState({ show: false, loanId: "" });
  const [paymentForm, setPaymentForm] = useState({ utr: "", amount: "", date: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    if (userRole === "Borrower") {
      router.push("/apply");
      return;
    }

    setRole(userRole);
    fetchData(token);
  }, [router]);

  const fetchData = async (token: string) => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data.data);
    } catch (err: any) {
      setError("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (loanId: string, status: string) => {
    try {
      const token = localStorage.getItem("token");
      await api.patch(`/dashboard/${loanId}/status`, { status });
      fetchData(token!); 
    } catch (err: any) {
      alert("Error updating status");
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await api.post(`/dashboard/${paymentModal.loanId}/payment`, paymentForm);
      alert("Payment Recorded Successfully!");
      setPaymentModal({ show: false, loanId: "" });
      setPaymentForm({ utr: "", amount: "", date: "" }); 
      fetchData(token!); 
    } catch (err: any) {
      alert(err.response?.data?.message || "Error recording payment");
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500 font-medium">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <DashboardHeader 
          role={role} 
          onLogout={() => { localStorage.clear(); router.push("/login"); }} 
        />

        {error && <div className="bg-red-50 text-red-500 p-4 rounded-lg mb-4">{error}</div>}

        <DashboardTable 
          data={data} 
          role={role} 
          onUpdateStatus={handleUpdateStatus} 
          onOpenPaymentModal={(loanId) => setPaymentModal({ show: true, loanId })} 
        />
      </div>

      <PaymentModal 
        show={paymentModal.show} 
        onClose={() => setPaymentModal({ show: false, loanId: "" })} 
        onSubmit={handleRecordPayment} 
        paymentForm={paymentForm} 
        setPaymentForm={setPaymentForm} 
      />
    </div>
  );
}
