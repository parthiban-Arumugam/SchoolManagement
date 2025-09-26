import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Profile from "./Profile";
import Attendance from "./Attendance";
import Grade from "./Grade";
import Timetable from "./Timetable";
import Assignments from "./Assignment";
import Announcements from "./Announcement";

const StudentDashboard = ({ studentId }) => {
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return <Profile studentId={studentId} />;
      case "timetable":
        return <Timetable studentId={studentId} />;
      case "attendance":
        return <Attendance studentId={studentId} />;
      case "grades":
        return <Grade studentId={studentId} />;
      case "assignments":
        return <Assignments studentId={studentId} />;
      case "announcements":
        return <Announcements studentId={studentId} />;
      default:
        return <Profile studentId={studentId} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* TopBar */}
      <div className="text-blue-950 flex justify-between items-center px-6 py-3 shadow-md">
        <h1 className="text-xl font-bold">Student Panel</h1>
        <button
          onClick={handleLogout}
          className="border px-3 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Body: Sidebar + Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-35 text-blue-950 p-5 flex flex-col">
          <ul className="space-y-3">
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "profile" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </li>
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "timetable" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("timetable")}
            >
              Timetable
            </li>
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "attendance" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("attendance")}
            >
              Attendance
            </li>
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "grades" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("grades")}
            >
              Grades
            </li>
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "announcements" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("announcements")}
            >
              Announcements
            </li>
            <li
              className={`cursor-pointer p-2 rounded ${activeTab === "assignments" ? "bg-blue-950 text-white" : ""}`}
              onClick={() => setActiveTab("assignments")}
            >
              Assignments
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-100">
          {renderTab()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
