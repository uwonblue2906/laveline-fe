import { useEffect, useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import EditOrder from "../../components/admin/EditOrder";
import API from "../../services/api";

export default function OrderAdmin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await API.get("/orders");
      setOrders(response.data.data);
    } catch (err) {
      setError("Failed to retrieve order data");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Received":
        return "bg-gray-100 text-gray-700";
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

  const filterOrders = orders.filter((order) => {
    const matchStatus = activeStatus === "All" || order.status === activeStatus;
    const matchSearch =
      search === "" ||
      order.code?.toLowerCase().includes(search.toLowerCase()) ||
      order.User?.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.Service?.name?.toLowerCase().includes(search.toLowerCase());

    return matchStatus && matchSearch;
  });

  const handleUpdateOrder = async () => {
    await fetchOrders();
  };

  const handleDeleteOrder = async (orderId) => {
    setOrders(orders.filter((order) => order.id !== orderId));
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-gray-500">Loading orders...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />
      <div className="flex-1 p-4">
        {" "}
        <div className="flex items-center justify-between mb-3">
          {" "}
          <div className="flex gap-4 border-b border-gray-200">
            {" "}
            {["All", "Received", "Processing", "Ready Pickup", "Completed"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setActiveStatus(status)}
                  className={`pb-2 text-sm ${
                    activeStatus === status
                      ? "border-b-2 border-black font-semibold text-black"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  {/* tampilin nama status */}
                  {status}
                  {status !== "All" &&
                    // selain all dia nampilin jumlahnya
                    `(${orders.filter((o) => o.status === status).length})`}
                </button>
              ),
            )}
          </div>
          <input
            type="text"
            placeholder="Search order..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 w-56 text-sm outline-none focus:border-[#185FA5]" // ← DIPERKECIL
          />
        </div>
        <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 px-3 text-gray-500 font-medium ">
                  Order ID
                </th>
                <th className="py-4 px-3 text-gray-500 font-medium ">
                  Customer
                </th>
                <th className="py-4 px-3 text-gray-500 font-medium ">
                  Service
                </th>
                <th className="py-4 px-3 text-gray-500 font-medium ">Weight</th>
                <th className="py-4 px-3 text-gray-500 font-medium ">Status</th>
                <th className="py-4 px-3 text-gray-500 font-medium ">Total</th>
                <th className="py-4 px-3 text-gray-500 font-medium ">
                  Pickup Date
                </th>
                <th className="py-4 px-3 text-gray-500 font-medium ">Photo</th>
                <th className="py-4 px-3 text-gray-500 font-medium ">Action</th>
              </tr>
            </thead>
            <tbody>
              {filterOrders.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-6 text-gray-500 ">
                    No orders yet
                  </td>
                </tr>
              ) : (
                filterOrders.map((order) => (
                  <tr key={order.id} className=" hover:bg-gray-50">
                    <td className="py-4 px-3 ">{order.code}</td>{" "}
                    <td className="py-4 px-3 ">{order.User?.name || "-"}</td>
                    <td className="py-4 px-3 ">{order.Service?.name || "-"}</td>
                    <td className="py-4 px-3 ">{order.weight} kg</td>
                    <td className="py-4 px-3">
                      <span
                        className={`${getStatusClass(order.status)} px-2 py-0.5 rounded-full text-xs font-medium`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-3">{formatRupiah(order.total)}</td>
                    <td className="py-4 px-3 ">
                      {formatDate(order.pickup_date)}
                    </td>
                    <td className="py-4 px-3">
                      {order.image ? (
                        <button
                          onClick={() =>
                            open(
                              `http://localhost:3000/uploads/${order.image}`,
                              "_blank",
                            )
                          }
                          className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded-lg text-xs hover:bg-pink-200"
                        >
                          View Photo
                        </button>
                      ) : (
                        <span className="text-gray-400 ">No photo</span>
                      )}
                    </td>
                    <td className="py-4 px-3">
                      <EditOrder
                        order={order}
                        onSave={handleUpdateOrder}
                        onDelete={handleDeleteOrder}
                      />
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
