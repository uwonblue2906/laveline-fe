import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import { Link } from "react-router-dom";
import API from "../../services/api";

export default function DashboardAdmin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect: jalan otomatis saat komponen pertama kali muncul
  useEffect(() => {
    fetchOrders();
  }, []); //jalanin sekali

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(""); //hapus error lama
      const response = await API.get("/orders");
      setOrders(response.data.data);
    } catch (err) {
      setError("Failed to retrieve order data");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const classes = {
      Received: "bg-gray-100 text-gray-700",
      Processing: "bg-yellow-100 text-yellow-700",
      "Ready Pickup": "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };
    return classes[status] || "bg-gray-100 text-gray-700";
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
    const date = new Date(dateString); //ubah dari string ke object date
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-center">
            <div className="text-gray-500">Loading data...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="bg-red-100 text-red-700 p-4 rounded-xl">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />

      <div className="flex-1 flex justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 w-full max-w-4xl">
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-[20px] font-semibold text-gray-800">
              Recent Orders
            </h1>

            <Link to="/orderadmin">
              <button className="border border-gray-400 hover:bg-[#e7e4e4] text-black px-3 py-2 rounded-xl text-[13px]">
                View All →
              </button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    ID
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Customer
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Service
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Weight
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Total
                  </th>
                  <th className="text-left py-3 px-4 text-gray-500 font-medium">
                    Pickup Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  // kalo gada data
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-500">
                      No orders yet
                    </td>
                  </tr>
                ) : (
                  // ambil 5 data terbaru
                  orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">{order.code || "-"}</td>
                      <td className="py-4 px-4">{order.User?.name || "-"}</td>
                      <td className="py-4 px-4">
                        {order.Service?.name || "-"}
                      </td>
                      <td className="py-4 px-4">{order.weight} kg</td>
                      <td className="py-4 px-4">
                        <span
                          //$ : masukin variabel ke string
                          className={`${getStatusClass(order.status)} px-3 py-1 rounded-full text-sm font-medium`}
                        >
                          {order.status || "-"}
                        </span>
                      </td>
                      <td className="py-4 px-4">{formatRupiah(order.total)}</td>
                      <td className="py-4 px-4">
                        {formatDate(order.pickup_date)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
