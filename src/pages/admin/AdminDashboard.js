import React, { useEffect, useState } from "react";
import { getAllStudents, getAllTeachers, getAllAnnouncements } from "../../service/api";

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [latestAnnouncement, setLatestAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsRes, teachersRes, announcementsRes] = await Promise.all([
          getAllStudents(),
          getAllTeachers(),
          getAllAnnouncements(),
        ]);

        setStudents(studentsRes?.data || []);
        setTeachers(teachersRes?.data || []);

        const announcementsData = announcementsRes?.data || [];
        if (announcementsData.length > 0) {
          const sorted = announcementsData.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setLatestAnnouncement(sorted[0]);
        }

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-gray-500 text-sm">Total Students</h2>
          <p className="text-2xl font-semibold text-blue-600">{students.length}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-gray-500 text-sm">Total Teachers</h2>
          <p className="text-2xl font-semibold text-green-600">{teachers.length}</p>
        </div>
      </div>

      {/* Recent Announcement */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">Recent Announcement</h2>
        {latestAnnouncement ? (
          <div>
            <h3 className="font-semibold">{latestAnnouncement.title}</h3>
            <p className="text-gray-600">{latestAnnouncement.message}</p>
            <p className="text-sm text-gray-400">
              {new Date(latestAnnouncement.createdAt).toLocaleString()}
            </p>
          </div>
        ) : (
          <p>No announcements yet</p>
        )}
      </div>
      
    </div>
  );
}
