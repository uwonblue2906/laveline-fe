import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { HiCheckCircle } from "react-icons/hi";
import API from "../../services/api";

export default function Payment() {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [method, setMethod] = useState("cash");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // Ambil data order dari sessionStorage saat halaman dimuat
  useEffect(() => {
    const pendingOrder = sessionStorage.getItem("pendingOrder");
    if (pendingOrder) {
      setOrder(JSON.parse(pendingOrder));
    } else {
      alert("Data order tidak ditemukan");
      navigate("/createorder");
    }
  }, [navigate]);

  const handlePayment = async () => {
    if (!order) {
      alert("Data order tidak ditemukan");
      navigate("/createorder");
      return;
    }

    if (method === "qris" && !showQR) {
      setShowQR(true);
      return;
    }

    setLoading(true);
    try {
      // Kirim order termasuk image (nama file foto)
      const orderResponse = await API.post("/orders", order, {
        headers: { "Content-Type": "application/json" },
      });

      const savedOrder = orderResponse.data.data;

      await API.post("/payments", {
        order_id: savedOrder.id,
        method: method,
      });

      await API.put(`/orders/${savedOrder.id}`, { status: "Received" });
      sessionStorage.removeItem("pendingOrder");

      setSuccess(true);
    } catch (err) {
      console.error("Payment gagal:", err);
      alert("Pembayaran gagal, silakan coba lagi");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f5f5f5]">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 w-full max-w-md text-center">
          <HiCheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold mb-2">Payment Successful!</h1>
          <p className="text-gray-500 mb-6">
            Your laundry order has been received.
            <br />
            Status: <span className="font-semibold">Received</span>
          </p>
          <Link to="/dashboarduser">
            <button className="w-full bg-[#185FA5] hover:bg-[#154f89] text-white py-3 rounded-2xl font-medium">
              Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    );
  }

  if (showQR && method === "qris") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f5f5f5]">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 w-full max-w-md text-center">
          <h1 className="text-2xl font-semibold mb-2">Scan QRIS</h1>
          <p className="text-gray-500 mb-4">
            Order: New Order
            <br />
            Total: Rp {order?.total?.toLocaleString()}
          </p>

          <div className="bg-white p-4 rounded-xl inline-block mx-auto mb-4">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=LAVELINE-ORDER-${Date.now()}`}
              alt="QR Code"
              className="w-48 h-48 mx-auto"
            />
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Scan QR code using Gopay, OVO, or ShopeePay
          </p>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-[#185FA5] hover:bg-[#154f89] text-white py-3 rounded-2xl font-medium"
          >
            {loading ? "Processing..." : "Confirm Payment"}
          </button>

          <button
            onClick={() => setShowQR(false)}
            className="w-full mt-3 border border-gray-300 py-3 rounded-2xl font-medium hover:bg-gray-50"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f5f5f5]">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 w-full max-w-md text-center">
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f5f5]">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-center mb-2">
          Payment Method
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Total: Rp {order?.total?.toLocaleString() || 0}
        </p>

        <div className="space-y-3 mb-6">
          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="method"
              value="cash"
              checked={method === "cash"}
              onChange={(e) => setMethod(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <span className="flex-1">Cash (Pay on pickup)</span>
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="method"
              value="transfer"
              checked={method === "transfer"}
              onChange={(e) => setMethod(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <span className="flex-1">Bank Transfer (BCA/Mandiri/BRI)</span>
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="method"
              value="qris"
              checked={method === "qris"}
              onChange={(e) => setMethod(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <span className="flex-1">QRIS</span>
          </label>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-[#185FA5] hover:bg-[#154f89] text-white py-3 rounded-2xl font-medium disabled:opacity-50"
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>

        <button
          onClick={() => {
            sessionStorage.removeItem("pendingOrder");
            navigate("/createorder");
          }}
          className="w-full mt-3 border border-gray-300 py-3 rounded-2xl font-medium hover:bg-gray-50"
        >
          Back
        </button>
      </div>
    </div>
  );
}
