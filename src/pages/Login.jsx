import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/auth.service";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); //gausah refresh waktu submit
    setError(""); //reset error sblm login

    try {
      const response = await login(email, password);
      // simpan token dan user ke localstorage
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      // redirect berdasarkan role
      if (response.user.role === "admin") {
        navigate("/dashboardadmin");
      } else {
        navigate("/dashboarduser");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 mt-3">
      <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-md grid grid-cols-1 md:grid-cols-2">
        <div className="p-10 md:p-10 flex items-center">
          <div className="w-full">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Login to your account
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              Don't have an account?
              <Link to="/register">
                <span className="text-[#185FA5] cursor-pointer font-medium ml-1">
                  Register
                </span>
              </Link>
            </p>
            {/* kalo ada error */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#185FA5] hover:bg-[#0C447C] transition text-white py-2.5 rounded-lg font-medium"
              >
                Login
              </button>
            </form>
          </div>
        </div>

        <div className="hidden md:block h-125">
          <img
            src="https://i.pinimg.com/736x/6f/3d/86/6f3d869f17093d2adf68d2b2989fdd3b.jpg"
            alt="Laundry"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
