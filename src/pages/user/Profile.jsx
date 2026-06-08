import { useState, useEffect } from "react";
import Sidebar from "../../components/user/Sidebar";
import API from "../../services/api";

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setName(user.name || "");
    setEmail(user.email || "");
    setPhone(user.phone || "");
    setAddress(user.address || "");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = user.id;

      const updateData = { name, email, phone, address };
      if (password) {
        updateData.password = password;
      }

      const response = await API.put(`/users/${userId}`, updateData);

      const updatedUser = { ...user, name, email, phone, address };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("Profile berhasil diupdate!");
      setPassword("");

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Gagal update profile");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <Sidebar />

      <div className="flex-1 flex justify-center p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-gray-200 p-6 w-full max-w-2xl"
        >
          <h1 className="text-2xl font-semibold mb-2">My Profile</h1>
          <p className="text-gray-500 mb-6">
            Manage your personal information.
          </p>

          {message && (
            <div
              className={`mb-4 p-3 rounded-xl text-sm ${isError ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
            >
              {message}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kosongkan jika tidak ingin mengganti"
                className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none focus:border-[#185FA5]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-sm text-gray-500">Address</label>
            <textarea
              rows="4"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded-2xl px-4 py-3 outline-none resize-none focus:border-[#185FA5]"
            ></textarea>
          </div>

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#185FA5] hover:bg-[#154f89] text-white px-5 py-3 rounded-2xl font-medium disabled:opacity-50"
            >
              {loading ? "Menyimpan..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
