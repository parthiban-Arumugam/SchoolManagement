import React, { useEffect, useState } from "react";
import { getAllStudents, deleteStudent } from "../../service/api";
import AddStudentForm from "../../forms/AddStudentForm";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchStudents = async () => {
    try {
      const res = await getAllStudents();
      setStudents(res.data);
      setFilteredStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    let filtered = students;

    if (searchText) {
      filtered = filtered.filter((s) =>
        s.user?.name?.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (selectedClass) {
      filtered = filtered.filter((s) => s.schoolClass?.name === selectedClass);
    }

    setFilteredStudents(filtered);
  }, [searchText, selectedClass, students]);

  const classes = [...new Set(students.map((s) => s.schoolClass?.name))];

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await deleteStudent(id);
      fetchStudents();
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Students</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Student
        </button>
      </div>

      {/* Search & Class Filter */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Classes</option>
          {classes.map((cls) => (
            <option key={cls} value={cls}>
              {cls}
            </option>
          ))}
        </select>
      </div>

      {/* Students Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Roll No</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Class</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td className="border p-2">{s.user?.name}</td>
              <td className="border p-2">{s.user?.email}</td>
              <td className="border p-2">{s.rollNo}</td>
              <td className="border p-2">{s.user?.phone}</td>
              <td className="border p-2">{s.schoolClass?.name}</td>
              <td className="border p-2">{s.user?.gender}</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => setShowForm(s)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <AddStudentForm
          studentData={typeof showForm === "object" ? showForm : null}
          onClose={() => setShowForm(false)}
          onSuccess={fetchStudents}
        />
      )}
    </div>
  );
}
