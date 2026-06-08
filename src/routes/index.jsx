import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import OrderAdmin from "../pages/admin/OrderAdmin";
import ServiceAdmin from "../pages/admin/ServiceAdmin";
import DashboardUser from "../pages/user/DashboardUser";
import CreateOrder from "../pages/user/CreateOrder";
import OrderUser from "../pages/user/OrderUser";
import Profile from "../pages/user/Profile";
import Payment from "../components/user/Payment";
import SettingsAdmin from "../pages/admin/SettingAdmin";
import PaymentInfo from "../pages/admin/PaymentInfo";

export const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  {
    path: "/dashboardadmin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <DashboardAdmin />
      </ProtectedRoute>
    ),
  },
  {
    path: "/orderadmin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <OrderAdmin />
      </ProtectedRoute>
    ),
  },
  {
    path: "/serviceadmin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <ServiceAdmin />
      </ProtectedRoute>
    ),
  },
  {
    path: "/settingadmin",
    element: (
      <ProtectedRoute requiredRole="admin">
        <SettingsAdmin />
      </ProtectedRoute>
    ),
  },
  {
    path: "/paymentinfo",
    element: (
      <ProtectedRoute requiredRole="admin">
        <PaymentInfo />
      </ProtectedRoute>
    ),
  },

  {
    path: "/dashboarduser",
    element: (
      <ProtectedRoute requiredRole="user">
        <DashboardUser />
      </ProtectedRoute>
    ),
  },
  {
    path: "/createorder",
    element: (
      <ProtectedRoute requiredRole="user">
        <CreateOrder />
      </ProtectedRoute>
    ),
  },
  {
    path: "/orderuser",
    element: (
      <ProtectedRoute requiredRole="user">
        <OrderUser />
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute requiredRole="user">
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/payment",
    element: (
      <ProtectedRoute requiredRole="user">
        <Payment />
      </ProtectedRoute>
    ),
  },
]);
