import React from "react";
import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const navigate = useNavigate();

  const onLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <header className="w-full border-b bg-white/70 backdrop-blur sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="font-semibold text-xl">School Admin</div>
        <button
          onClick={onLogout}
          className="px-3 py-1.5 rounded-lg border hover:bg-gray-50"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
