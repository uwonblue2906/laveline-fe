import { useState, useEffect } from "react";
import Sidebar from "../../components/admin/Sidebar";
import API from "../../services/api";

export default function SettingsAdmin() {
  const [formData, setFormData] = useState({
    business_name: "Laveline",
    whatsapp_number: "0812-0000-1234",
    email: "admin@gmail.com",
    laundry_status: "Open",
    address: "Jl. Raya Bogor No. 88, Kel. Sindangsari, Kec. Bogor Timur",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const adminUser = JSON.parse(localStorage.getItem("user") || "{}");
  useEffect(() => {
    const saved = localStorage.getItem("laundrySettings");
    if (saved) {
      // timpa nilai default dengan yang tersimpan
      setFormData(JSON.parse(saved)); //ubah jadi object dari string
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      localStorage.setItem("laundrySettings", JSON.stringify(formData)); //simpan ke localStorage
      // update email di db (kalo email berubah)
      // email di form beda sm email yang disimpen
      if (formData.email !== adminUser.email && adminUser.id) {
        await API.put(`/users/${adminUser.id}`, { email: formData.email });
        // update localStorage user
        const updatedUser = { ...adminUser, email: formData.email };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setMessage("Settings saved & admin email updated!");
      } else {
        setMessage("Settings saved!");
      }
      setTimeout(() => setMessage(""), 3000); //pesan ilg kalo udah 3 detik
    } catch (err) {
      setMessage("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />

      <div className="flex-1 flex justify-center items-start pt-4 px-3">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 w-full max-w-4xl"
        >
          <h1 className="text-2xl font-semibold mb-1">Laundry Information</h1>
          <p className="text-gray-500 mb-6">
            Manage your business information and operational details.
          </p>

          {message && (
            <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-xl text-sm">
              {message}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Business Name</label>
              <input
                type="text"
                name="business_name"
                value={formData.business_name}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">WhatsApp Number</label>
              <input
                type="text"
                name="whatsapp_number"
                value={formData.whatsapp_number}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Email (Business)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              />
              <p className="text-xs text-gray-400 mt-1">
                Email ini akan mengupdate email admin juga
              </p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Laundry Status</label>
              <select
                name="laundry_status"
                value={formData.laundry_status}
                onChange={handleChange}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              >
                <option>Open</option>
                <option>Closed</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="text-sm text-gray-500">Address</label>
            <textarea
              name="address"
              rows="4"
              value={formData.address}
              onChange={handleChange}
              className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none resize-none focus:border-[#185FA5]"
            />
          </div>

          <div className="flex justify-end mt-8">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#185FA5] hover:bg-[#154f89] text-white px-5 py-3 rounded-2xl font-medium transition-all disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
