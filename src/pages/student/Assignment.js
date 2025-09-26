import React, { useEffect, useState } from "react";
import { getStudentProfile, getAssignmentsByClass } from "../../service/api";
import { useAuth } from "../../context/AuthContext"; 
const Assignment = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useAuth(); 

  useEffect(() => {
    const fetchAssignments = async () => {
      if (!user?.id) {
        setError("User ID not found. Please login.");
        setLoading(false);
        return;
      }

      try {
        const profileRes = await getStudentProfile(user.id);
        const classId = profileRes.data.schoolClass?.id;

        if (!classId) {
          setError("Class ID not found for student.");
          setLoading(false);
          return;
        }

        const assignmentsRes = await getAssignmentsByClass(classId);
        setAssignments(assignmentsRes.data);
      } catch (err) {
        console.error("Error fetching assignments:", err);
        setError("Failed to fetch assignments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, [user?.id]);

  if (loading) return <p>Loading assignments...</p>;
  if (error) return <p>{error}</p>;
  if (!assignments.length) return <p>No assignments found for your class.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Assignments</h2>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Description</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((assignment) => (
            <tr key={assignment.id}>
              <td className="border px-4 py-2">{assignment.title}</td>
              <td className="border px-4 py-2">{assignment.description}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Assignment;
