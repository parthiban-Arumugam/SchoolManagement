import React, { useEffect, useState } from "react";
import { getAllClasses, createAssignment, getTeacher, getAllAssignmentsByTeacher, deleteAssignment } from "../../service/api";
import { useAuth } from "../../context/AuthContext";

export default function AssignmentsPage() {
  const { user } = useAuth(); 
  const [teacher, setTeacher] = useState(null);
  const [classes, setClasses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newAssignment, setNewAssignment] = useState({
    title: "",
    description: "",
    classId: "",
  });


  useEffect(() => {
    if (user?.id) {
      getTeacher(user.id)
        .then((res) => setTeacher(res.data))
        .catch((err) => console.error("Error fetching teacher:", err));
    }
  }, [user]);

  useEffect(() => {
    getAllClasses()
      .then((res) => setClasses(res.data))
      .catch((err) => console.error("Error fetching classes:", err));
  }, []);

  useEffect(() => {
    if (teacher?.id) {
      getAllAssignmentsByTeacher(teacher.id)
        .then((res) => {
          setAssignments(res.data);
          setLoading(false);
        })
        .catch((err) => console.error(err));
    }
  }, [teacher]);

  const handleChange = (e) => {
    setNewAssignment({ ...newAssignment, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!teacher || !newAssignment.classId) return;

    createAssignment(teacher.id, newAssignment.classId, {
      title: newAssignment.title,
      description: newAssignment.description,
    })
      .then((res) => {
        setAssignments([...assignments, res.data]);
        setNewAssignment({ title: "", description: "", classId: "" });
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    deleteAssignment(id)
      .then(() => {
        setAssignments(assignments.filter((a) => a.id !== id));
      })
      .catch((err) => console.error(err));
  };

  if (loading) return <p>Loading assignments...</p>;

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">My Assignments</h2>

      {/* Create new assignment */}
      <form onSubmit={handleSubmit} className="mb-6 border p-4 rounded bg-gray-50">
        <h3 className="font-semibold mb-2">Create New Assignment</h3>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newAssignment.title}
          onChange={handleChange}
          className="border p-2 w-full mb-2"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={newAssignment.description}
          onChange={handleChange}
          className="border p-2 w-full mb-2"
          required
        />
        <select
          name="classId"
          value={newAssignment.classId}
          onChange={handleChange}
          className="border p-2 w-full mb-2"
          required
          size={5}
        >
          <option value="">Select Class</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Create Assignment
        </button>
      </form>

      {/* Assignment list */}
      {assignments.length === 0 ? (
        <p>No assignments yet.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Class</th>
              <th className="border px-4 py-2">Upload Date</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id}>
                <td className="border px-4 py-2">{a.title}</td>
                <td className="border px-4 py-2">{a.description}</td>
                <td className="border px-4 py-2">{a.schoolClass?.name}</td>
                <td className="border px-4 py-2">{a.uploadDate}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
