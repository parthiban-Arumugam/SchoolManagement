import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const base = "/admin";
  const linkCls = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-sm ${
      isActive ? "bg-gray-900 text-white" : "hover:bg-gray-100"
    }`;

  return (
    <aside className="w-35 shrink-0 border-r bg-white h-[calc(100vh-56px)] sticky top-[56px]">
      <nav className="p-3 space-y-1">
        <NavLink className={linkCls} to={`${base}/dashboard`}>
          Dashboard
        </NavLink>
        <NavLink className={linkCls} to={`${base}/students`}>
          Students
        </NavLink>
        <NavLink className={linkCls} to={`${base}/teachers`}>
          Teachers
        </NavLink>
        <NavLink className={linkCls} to={`${base}/classes`}>
          Timetable
        </NavLink>
        <NavLink className={linkCls} to={`${base}/announcements`}>
          Announcements
        </NavLink>
        <NavLink className={linkCls} to={`${base}/reports`}>
          Reports
        </NavLink>
      </nav>
    </aside>
  );
}
