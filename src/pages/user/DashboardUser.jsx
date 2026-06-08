import { useEffect, useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import API from "../../services/api";
import { Link } from "react-router-dom";

export default function DashboardUser() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil data user dari localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Ambil order berdasarkan user_id yang login
      const response = await API.get(`/orders?user_id=${user.id}`);
      console.log("Data dari API:", response.data);

      // Urutkan dari yang terbaru (createdAt terbaru)
      const sortedOrders = response.data.data.sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });

      setOrders(sortedOrders);
    } catch (err) {
      console.error("Gagal ambil data:", err);
      setError("Gagal mengambil data order");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Processing":
        return "bg-yellow-100 text-yellow-700";
      case "Ready Pickup":
        return "bg-blue-100 text-blue-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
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
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // 🔥 AMBIL 3 DATA TERBARU SAJA (Bisa diganti 5 atau 10)
  const recentOrders = orders.slice(0, 3);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-gray-500">Loading data...</div>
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

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <Link to="/orderuser">
            <button className="border border-gray-400 hover:bg-[#e7e4e4] text-black px-3 py-2 rounded-xl text-[13px]">
              View All Orders →
            </button>
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
            Belum ada order
          </div>
        ) : (
          <div className="grid gap-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-gray-200 p-5"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="font-semibold text-lg">{order.code}</h2>
                    <p className="text-gray-500">
                      {order.Service?.name || "-"}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 text-sm">
                  <p>
                    <span className="text-gray-500">Price:</span>{" "}
                    {formatRupiah(order.total)}
                  </p>
                  <p>
                    <span className="text-gray-500">Weight:</span>{" "}
                    {order.weight} kg
                  </p>
                  <p>
                    <span className="text-gray-500">Pickup Date: </span>
                    {formatDate(order.pickup_date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
