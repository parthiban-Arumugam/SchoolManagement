import React, { useEffect, useState } from "react";
import { getAllTeachers, deleteTeacher } from "../../service/api";
import AddTeacherForm from "../../forms/AddTeacherForm";

export default function ManageTeachers() {
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchTeachers = async () => {
    try {
      const res = await getAllTeachers();
      setTeachers(res.data);
      setFilteredTeachers(res.data);
    } catch (err) {
      console.error("Failed to fetch teachers:", err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  useEffect(() => {
    let filtered = teachers;

    if (searchText) {
      filtered = filtered.filter((t) =>
        t.user.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (selectedDepartment) {
      filtered = filtered.filter((t) => t.department === selectedDepartment);
    }

    setFilteredTeachers(filtered);
  }, [searchText, selectedDepartment, teachers]);

  const departments = [...new Set(teachers.map((t) => t.department))];

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      await deleteTeacher(id);
      fetchTeachers();
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Teachers</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Teacher
        </button>
      </div>

      {/* Search & Department Filter */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Departments</option>
          {departments.map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>
      </div>

      {/* Teachers Table */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Subject</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTeachers.map((t) => (
            <tr key={t.id}>
              <td className="border p-2">{t.user.name}</td>
              <td className="border p-2">{t.user.email}</td>
              <td className="border p-2">{t.user.phone}</td>
              <td className="border p-2">{t.department}</td>
              <td className="border p-2">{t.subject ? t.subject.name : "-"}</td>
              <td className="border p-2">{t.user.gender}</td>
              <td className="border p-2 flex gap-2">
                <button
                  onClick={() => setShowForm(t)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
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
        <AddTeacherForm
          teacherData={typeof showForm === "object" ? showForm : null}
          onClose={() => setShowForm(false)}
          onSuccess={fetchTeachers}
        />
      )}
    </div>
  );
}
