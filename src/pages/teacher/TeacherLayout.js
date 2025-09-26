import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function TeacherLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); 
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar */}
      <header className="flex items-center justify-between bg-white text-blue-950 p-4 shadow">
        <h1 className="text-xl font-bold">
          Teacher Panel {user?.name ? `- ${user.name}` : ""}
        </h1>
        <button
          onClick={handleLogout}
          className="border hover:bg-gray-300 px-4 py-2 rounded"
        >
          Logout
        </button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-48 bg-white text-blue-950 p-4 border-r">
          <nav className="flex flex-col gap-2">
            <Link
              to="/teacher/attendance"
              className="hover:bg-gray-200 p-2 rounded"
            >
              Attendance
            </Link>
            <Link
              to="/teacher/assignments"
              className="hover:bg-gray-200 p-2 rounded"
            >
              Assignments
            </Link>
            <Link
              to="/teacher/grades"
              className="hover:bg-gray-200 p-2 rounded"
            >
              Grades
            </Link>
            <Link
              to="/teacher/timetable"
              className="hover:bg-gray-200 p-2 rounded"
            >
              Timetable
            </Link>
            <Link
              to="/teacher/teacherannouncements"
              className="hover:bg-gray-200 p-2 rounded"
            >
              Announcements
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
