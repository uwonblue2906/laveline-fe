import { useEffect, useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import API from "../../services/api";
import html2pdf from "html2pdf.js";

export default function OrderUser() {
  const [activeOrders, setActiveOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("active");
  const [exporting, setExporting] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await API.get(`/orders?user_id=${user.id}`);
      const allOrders = response.data.data || [];

      const active = allOrders.filter((order) => order.status !== "Completed");
      const completed = allOrders.filter(
        (order) => order.status === "Completed",
      );

      setActiveOrders(active);
      setCompletedOrders(completed);
    } catch (err) {
      console.error("Gagal ambil order:", err);
      setError("Gagal mengambil data order");
    } finally {
      setLoading(false);
    }
  };

  const exportToPDF = () => {
    if (completedOrders.length === 0) {
      alert("Tidak ada riwayat order untuk diexport");
      return;
    }

    setExporting(true);

    const element = document.createElement("div");
    element.innerHTML = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <title>Laporan Order Laundry</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      body {
        font-family: 'Times New Roman', Times, serif;
        padding: 30px;
        background: white;
      }
      
    
      .header {
        text-align: center;
        margin-bottom: 25px;
        padding-bottom: 15px;
        border-bottom: 2px solid #333;
      }
      .header h1 {
        font-size: 24px;
        font-weight: bold;
        letter-spacing: 2px;
        margin-bottom: 5px;
      }
      .header h3 {
        font-size: 14px;
        font-weight: normal;
        margin-bottom: 3px;
      }
      .header p {
        font-size: 12px;
        color: #555;
      }
      
     
      .info-section {
        display: flex;
        justify-content: space-between;
        margin-bottom: 25px;
        font-size: 12px;
        padding-bottom: 10px;
        border-bottom: 1px dashed #999;
      }
      
     
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
      }
      th {
        background-color: #e7e7e7;
        border: 1px solid #aaa;
        padding: 10px 8px;
        font-size: 12px;
        font-weight: bold;
        text-align: center;
      }
      td {
        border: 1px solid #ccc;
        padding: 8px;
        font-size: 11px;
        vertical-align: top;
      }
      .text-left {
        text-align: left;
      }
      .text-center {
        text-align: center;
      }
      .text-right {
        text-align: right;
      }
      
      
      .footer {
        margin-top: 35px;
        text-align: right;
        font-size: 11px;
      }
      .signature {
        margin-top: 40px;
        text-align: right;
        font-size: 11px;
      }
      .signature div {
        margin-top: 25px;
      }
      
      /* Warna status (opsional biar enak dilihat) */
      .status-processing { color: #d97706; }
      .status-completed { color: #10b981; }
      .status-ready { color: #3b82f6; }
    </style>
  </head>
  <body>
    
    
    <div class="header">
      <h1>LAVELINE LAUNDRY</h1>
      <h3>Jasa Cuci & Setrika Profesional</h3>
      <p>Jl. Raya Bogor No. 88, Bogor Timur | Telp. 0812-3456-7890</p>
    </div>

    
    <div style="text-align: center; margin: 20px 0;">
      <h2 style="font-size: 18px; text-decoration: underline;">LAPORAN RIWAYAT ORDER</h2>
      <p style="font-size: 12px; margin-top: 5px;">Periode: Semua</p>
    </div>

  
    <div class="info-section">
      <div>
        <strong>Nama Customer:</strong> ${user.name || user.email}<br>
        <strong>Tanggal Cetak:</strong> ${new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
      </div>
      <div>
        <strong>Total Order Selesai:</strong> ${completedOrders.length} order(s)
      </div>
    </div>

   
    <table>
      <thead>
        <tr>
          <th width="5%">No</th>
          <th width="15%">Order ID</th>
          <th width="20%">Layanan</th>
          <th width="10%">Berat</th>
          <th width="15%">Total</th>
          <th width="15%">Status</th>
          <th width="20%">Tanggal Ambil</th>
        </tr>
      </thead>
      <tbody>
        ${completedOrders
          .map(
            (order, index) => `
          <tr>
            <td class="text-center">${index + 1}</td>
            <td class="text-center">${order.code}</td>
            <td>${order.Service?.name || "-"}</td>
            <td class="text-center">${order.weight} kg</td>
            <td class="text-right">Rp ${order.total?.toLocaleString()}</td>
            <td class="text-center">${order.status}</td>
            <td class="text-center">${new Date(order.pickup_date).toLocaleDateString("id-ID", { day: "numeric", month: "numeric", year: "numeric" })}</td>
          </tr>
        `,
          )
          .join("")}
      </tbody>
    </table>

    
    <div style="margin-top: 15px; text-align: right; font-size: 12px;">
      <strong>Total Keseluruhan: Rp ${completedOrders.reduce((sum, order) => sum + (order.total || 0), 0).toLocaleString()}</strong>
    </div>

   
    <div style="margin-top: 25px; font-size: 11px; border-top: 1px dashed #aaa; padding-top: 10px;">
      <p><em>Catatan: Laporan ini dibuat secara otomatis oleh sistem Laveline Laundry.</em></p>
    </div>

   
    <div class="signature">
      <div>Hormat kami,</div>
      <div style="margin-top: 35px;">( _________________ )</div>
      <div>Pimpinan Laveline Laundry</div>
    </div>

  </body>
  </html>
`;

    // Konfigurasi PDF
    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5],
      filename: `Laporan_Order_${user.name}_${new Date().toISOString().slice(0, 10)}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        setExporting(false);
      });
  };

  const getStatusClass = (status) => {
    const classes = {
      Received: "bg-gray-100 text-gray-700",
      Processing: "bg-yellow-100 text-yellow-700",
      "Ready Pickup": "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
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
    const date = new Date(dateString);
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
          <div className="text-gray-500">Loading...</div>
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
        <div className="flex gap-6 border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab("active")}
            className={`pb-3 font-medium ${
              activeTab === "active"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            Active Orders ({activeOrders.length})
          </button>

          <button
            onClick={() => setActiveTab("completed")}
            className={`pb-3 font-medium ${
              activeTab === "completed"
                ? "border-b-2 border-black text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            Order History ({completedOrders.length})
          </button>
        </div>

        {activeTab === "active" && (
          <div className="space-y-4">
            {activeOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
                Belum ada order aktif. Yuk buat order!
              </div>
            ) : (
              activeOrders.map((order) => (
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
                      className={`${getStatusClass(order.status)} px-3 py-1 rounded-full text-sm`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <p>
                      <span className="text-gray-500">Weight:</span>{" "}
                      {order.weight} kg
                    </p>
                    <p>
                      <span className="text-gray-500">Total:</span>{" "}
                      {formatRupiah(order.total)}
                    </p>
                    <p>
                      <span className="text-gray-500">Pickup Date:</span>{" "}
                      {formatDate(order.pickup_date)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "completed" && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Order History</h2>
              <button
                onClick={exportToPDF}
                disabled={exporting || completedOrders.length === 0}
                className="bg-[#185FA5] hover:bg-[#154f89] text-white px-4 py-2 rounded-xl text-sm disabled:opacity-50"
              >
                {exporting ? "Exporting..." : "Export PDF"}
              </button>
            </div>

            <div className="space-y-4">
              {completedOrders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
                  Belum ada riwayat order.
                </div>
              ) : (
                completedOrders.map((order) => (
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
                        className={`${getStatusClass(order.status)} px-3 py-1 rounded-full text-sm`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 text-sm">
                      <p>
                        <span className="text-gray-500">Weight:</span>{" "}
                        {order.weight} kg
                      </p>
                      <p>
                        <span className="text-gray-500">Total:</span>{" "}
                        {formatRupiah(order.total)}
                      </p>
                      <p>
                        <span className="text-gray-500">Pickup Date:</span>{" "}
                        {formatDate(order.pickup_date)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
