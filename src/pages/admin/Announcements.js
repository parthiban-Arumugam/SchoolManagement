import React, { useEffect, useState } from "react";
import AddAnnouncementForm from "../../forms/AddAnnouncementsForm";
import { getAllAnnouncements, deleteAnnouncement } from "../../service/api";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // Fetch announcements from backend
  const fetchAnnouncements = async () => {
    try {
      const res = await getAllAnnouncements();
      setAnnouncements(res.data);
    } catch (err) {
      console.error("Failed to fetch announcements:", err);
      alert("Failed to load announcements.");
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Handle deletion
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;

    try {
      const res = await deleteAnnouncement(id);
      if (res.status === 200 || res.status === 204) {
        // Remove deleted announcement from state immediately
        setAnnouncements((prev) => prev.filter((ann) => ann.id !== id));
      } else {
        console.error("Delete failed", res);
        alert("Failed to delete announcement");
      }
    } catch (err) {
      console.error("Failed to delete announcement:", err);
      alert("Error deleting announcement");
    }
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Announcements</h1>
        <button
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          onClick={() => setShowForm(true)}
        >
          Add Announcement
        </button>
      </div>

      {/* Announcements List */}
      {announcements.length === 0 ? (
        <p className="text-gray-500">No announcements found.</p>
      ) : (
        <div className="grid gap-4">
          {announcements.map((ann) => (
            <div key={ann.id} className="border p-4 rounded shadow">
              <h2 className="text-lg font-bold">{ann.title}</h2>
              <p>{ann.message}</p>
              <p className="text-sm text-gray-500">
                Target: {ann.targetRole} | Posted: {new Date(ann.createdAt).toLocaleString()}
              </p>
              <button
                onClick={() => handleDelete(ann.id)}
                className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add Announcement Modal */}
      {showForm && (
        <AddAnnouncementForm
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            fetchAnnouncements();
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
}
