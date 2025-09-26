import React, { useEffect, useState } from "react";
import { getAllAnnouncements } from "../../service/api";

export default function TeacherAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await getAllAnnouncements();
        setAnnouncements(res.data);
      } catch (err) {
        console.error("Error fetching announcements:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnnouncements();
  }, []);

  if (loading) return <p>Loading announcements...</p>;
  if (!announcements.length) return <p>No announcements found.</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Announcements</h2>
      <ul className="space-y-3">
        {announcements.map((a) => (
          <li
            key={a.id}
            className="border p-3 rounded-md bg-white shadow-sm"
          >
            <h3 className="font-bold">{a.title}</h3>
            <p>{a.message}</p>
            <p className="text-sm text-gray-500">
              Date: {new Date(a.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
