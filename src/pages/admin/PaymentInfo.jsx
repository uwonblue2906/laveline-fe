import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import API from "../../services/api";

export default function PaymentInfo() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await API.get("/payments");
      setPayments(response.data.data);
    } catch (err) {
      console.error("Failed to fetch payments:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(angka);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const filteredPayments = payments;

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-gray-500">Loading payments...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />

      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[20px] font-semibold text-gray-800">
            Payment Information
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
          <table className="w-full min-w-235">
            <thead>
              <tr className="border-b text-left">
                <th className="py-4 px-5 text-gray-500 font-medium">
                  Order ID
                </th>
                <th className="py-4 px-5 text-gray-500 font-medium">
                  Customer
                </th>
                <th className="py-4 px-5 text-gray-500 font-medium">Total</th>
                <th className="py-4 px-5 text-gray-500 font-medium">Method</th>
                <th className="py-4 px-5 text-gray-500 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No payment data found
                  </td>
                </tr>
              ) : (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="py-4 px-5">{payment.Order?.code || "-"}</td>
                    <td className="py-4 px-5">
                      {payment.Order?.User?.name || "-"}
                    </td>
                    <td className="py-4 px-5">
                      {formatRupiah(payment.Order?.total)}
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          payment.method === "cash"
                            ? "bg-emerald-100 text-emerald-700"
                            : payment.method === "transfer"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {payment.method === "cash"
                          ? "Cash"
                          : payment.method === "transfer"
                            ? "Bank Transfer"
                            : "QRIS"}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      {formatDate(payment.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
