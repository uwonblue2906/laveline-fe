import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/user/Sidebar";
import API from "../../services/api";

export default function CreateOrder() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [formData, setFormData] = useState({
    user_id: user.id,
    service_id: "",
    weight: "",
    status: "Received",
    total: "",
    pickup_date: "",
  });
  const [image, setImage] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoadingServices(true);
      const response = await API.get("/services");
      const activeServices = response.data.data.filter(
        (service) => service.status === "Active",
      );
      setServices(activeServices);
    } catch (err) {
      console.error("Gagal ambil service:", err);
    } finally {
      setLoadingServices(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  useEffect(() => {
    if (formData.service_id && formData.weight) {
      const service = services.find((s) => s.id == formData.service_id);
      if (service) {
        const total = service.price * parseFloat(formData.weight);
        setFormData((prev) => ({ ...prev, total: total }));
      }
    }
  }, [formData.weight, formData.service_id, services]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.service_id) {
      setError("Pilih layanan dulu!");
      setLoading(false);
      return;
    }
    if (!formData.weight || formData.weight <= 0) {
      setError("Masukkan berat yang valid!");
      setLoading(false);
      return;
    }
    if (!formData.pickup_date) {
      setError("Pilih tanggal pengambilan!");
      setLoading(false);
      return;
    }

    try {
      let imageFilename = null;

      if (image) {
        const imageData = new FormData();
        imageData.append("image", image);
        const imageResponse = await API.post("/upload", imageData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageFilename = imageResponse.data.filename;
      }

      const orderData = {
        user_id: formData.user_id,
        service_id: formData.service_id,
        weight: formData.weight,
        status: "Received",
        total: formData.total,
        pickup_date: formData.pickup_date,
        image: imageFilename,
      };

      sessionStorage.setItem("pendingOrder", JSON.stringify(orderData));
      navigate("/payment");
    } catch (err) {
      console.error("Error detail:", err);
      setError(err.response?.data?.message || "Gagal menyimpan data order");
    } finally {
      setLoading(false);
    }
  };

  if (loadingServices) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <Sidebar />
        <div className="flex-1 flex justify-center items-center">
          <div className="text-gray-500">Loading layanan...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />
      <div className="flex-1 flex justify-center p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-gray-200 p-6 w-full max-w-xl"
        >
          <h1 className="text-2xl font-semibold mb-2">Create Order</h1>
          <p className="text-gray-500 mb-6">Fill in your laundry details.</p>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-500">Customer Name</label>
              <input
                type="text"
                value={user.name || ""}
                disabled
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 bg-gray-100"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Service</label>
              <select
                name="service_id"
                value={formData.service_id}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
                required
              >
                <option value="">Pilih Layanan</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} - Rp {service.price.toLocaleString()}/kg
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                step="0.1"
                placeholder="Enter weight"
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Pickup Date</label>
              <input
                type="date"
                name="pickup_date"
                value={formData.pickup_date}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-500">Photo (Bukti)</label>
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-2 file:mr-4 file:border-0 file:bg-[#5d5e61] file:text-white file:px-4 file:py-2 file:rounded-xl"
            />
            <p className="text-xs text-gray-400 mt-2">
              Upload foto pakaian (opsional)
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-5">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Estimated Total</span>
              <span className="text-lg font-semibold text-[#185FA5]">
                Rp {formData.total ? formData.total.toLocaleString() : "0"}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#185FA5] hover:bg-[#154f89] text-white py-3 rounded-2xl font-medium disabled:opacity-50"
          >
            {loading ? "Processing..." : "Order & Pay"}
          </button>
        </form>
      </div>
    </div>
  );
}
