import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  console.log("Token:", token ? "ADA" : "TIDAK ADA");
  console.log("User data:", user);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  let userRole = user.role;

  if (!userRole) {
    console.warn("Role tidak ditemukan di user, coba cek data user:", user);
    userRole = "user";
  }

  if (requiredRole && userRole !== requiredRole) {
    if (userRole === "admin") {
      return <Navigate to="/dashboardadmin" replace />;
    }
    return <Navigate to="/dashboarduser" replace />;
  }

  return children;
}
