"use client";

import { HiHome, HiClipboardList } from "react-icons/hi";
import { HiPlus, HiUser } from "react-icons/hi2";
import { HiLogout } from "react-icons/hi";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="w-60 h-screen bg-[#f5f5f4] border-r border-black/12 flex flex-col sticky top-0">
      <div className="px-4 pt-4 pb-3.5 flex items-center gap-2 border-b border-black/12">
        <span className="text-[20px] font-semibold text-[#1a1a18]">
          Laveline
        </span>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="py-2.5">
          <div className="px-4 py-1 text-[12px] uppercase text-[#9c9a92]">
            Main Menu
          </div>

          <NavLink to="/dashboarduser">
            {({ isActive }) => (
              <button
                className={`w-full flex items-center gap-2 px-4 py-2 text-[15px] border-r-2 transition-all ${isActive ? "bg-white border-r-[#185FA5] text-[#1a1a18]" : "border-r-transparent text-[#5f5e5a] hover:bg-[#efefed]"}`}
              >
                <HiHome className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
            )}
          </NavLink>

          <NavLink to="/createorder">
            {({ isActive }) => (
              <button
                className={`w-full flex items-center gap-2 px-4 py-2 text-[15px] border-r-2 transition-all ${isActive ? "bg-white border-r-[#185FA5] text-[#1a1a18]" : "border-r-transparent text-[#5f5e5a] hover:bg-[#efefed]"}`}
              >
                <HiPlus className="w-5 h-5" />
                <span>Create Order</span>
              </button>
            )}
          </NavLink>

          <NavLink to="/orderuser">
            {({ isActive }) => (
              <button
                className={`w-full flex items-center gap-2 px-4 py-2 text-[15px] border-r-2 transition-all ${isActive ? "bg-white border-r-[#185FA5] text-[#1a1a18]" : "border-r-transparent text-[#5f5e5a] hover:bg-[#efefed]"}`}
              >
                <HiClipboardList className="w-5 h-5" />
                <span>My Orders</span>
              </button>
            )}
          </NavLink>
        </div>

        <div className="py-2.5">
          <div className="px-4 py-1 text-[12px] uppercase text-[#9c9a92]">
            Other
          </div>

          <NavLink to="/profile">
            {({ isActive }) => (
              <button
                className={`w-full flex items-center gap-2 px-4 py-2 text-[15px] border-r-2 transition-all ${isActive ? "bg-white border-r-[#185FA5] text-[#1a1a18]" : "border-r-transparent text-[#5f5e5a] hover:bg-[#efefed]"}`}
              >
                <HiUser className="w-5 h-5" />
                <span>Profile</span>
              </button>
            )}
          </NavLink>
        </div>
      </div>

      <div className="px-4 py-3 border-t border-black/12">
        <div className="mb-3">
          <div className="text-[15px] text-[#1a1a18] font-medium">
            {user.name || "User"}
          </div>
          <div className="text-[13px] text-[#5f5e5a] truncate">
            {user.email || "user@email.com"}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-5 py-2 text-[14px] text-red-600 hover:bg-[#efefed] rounded-lg transition-all"
        >
          <HiLogout className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
