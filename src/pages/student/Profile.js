import React, { useEffect, useState } from "react";
import { getStudentProfile } from "../../service/api";
import { useAuth } from "../../context/AuthContext";
import EditStudentDetails from "../../forms/EditStudentDetails";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const fetchProfile = async () => {
    if (!user) return; 
    try {
      const res = await getStudentProfile(user.id); 
      setProfile(res.data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  if (!profile) return <p className="p-4">Loading profile...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <div className="space-y-3">
        <p><strong>Name:</strong> {profile.user?.name || profile.name}</p>
        <p><strong>Email:</strong> {profile.user?.email}</p>
        <p><strong>Roll No:</strong> {profile.rollNo}</p>
        <p><strong>Phone:</strong> {profile.user?.phone}</p>
        <p><strong>Address:</strong> {profile.address}</p>
        <p><strong>Class:</strong> {profile.schoolClass?.name}</p>

        <button
          onClick={() => setEditMode(true)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Edit Profile
        </button>
      </div>

      {/* Floating Modal for Editing */}
      {editMode && (
        <EditStudentDetails
        studentId={profile.user.id}  
          initialData={profile}
          onClose={() => setEditMode(false)}
          onUpdate={fetchProfile} 
        />
      )}
    </div>
  );
}
