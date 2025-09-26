import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; 

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); 
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <header className="flex items-center justify-between bg-white text-blue-950 p-4 shadow">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <button
          onClick={handleLogout}
          className="border hover:bg-gray-300 px-4 py-2 rounded"
        >
          Logout
        </button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-35 bg-white text-blue-950 p-4">
          <nav className="flex flex-col gap-2">
            <Link to="/admin/dashboard" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
            <Link to="/admin/students" className="hover:bg-gray-700 p-2 rounded">Manage Students</Link>
            <Link to="/admin/teachers" className="hover:bg-gray-700 p-2 rounded">Manage Teachers</Link>
            <Link to="/admin/classes" className="hover:bg-gray-700 p-2 rounded">Manage Classes</Link>
            <Link to="/admin/reports" className="hover:bg-gray-700 p-2 rounded">Reports</Link>
            <Link to="/admin/announcements" className="hover:bg-gray-700 p-2 rounded">Announcements</Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
