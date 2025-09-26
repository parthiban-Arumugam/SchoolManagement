import React, { useEffect, useState } from "react";
import { updateStudentProfile, getAllClasses } from "../service/api";

export default function EditStudentDetails({ initialData, onClose, onUpdate, studentId }) {
  const [formData, setFormData] = useState({
    rollNo: initialData.rollNo || "",
    address: initialData.address || "",
    schoolClassId: initialData.schoolClass?.id || "",
    name: initialData.user?.name || "",
    phone: initialData.user?.phone || ""
  });

  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await getAllClasses();
        setClasses(res.data);
      } catch (err) {
        console.error("Error fetching classes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        rollNo: formData.rollNo,
        address: formData.address,
        schoolClass: formData.schoolClassId ? { id: parseInt(formData.schoolClassId) } : null,
        user: {
          name: formData.name,
          phone: formData.phone
        }
      };

      await updateStudentProfile(studentId, payload);

      alert("Student details updated successfully!");
      onUpdate(); 
      onClose();  
    } catch (err) {
      console.error("Error updating student details:", err);
      alert("Failed to update student details.");
    }
  };

  if (loading) return <p className="p-4">Loading classes...</p>;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
        <h2 className="text-xl font-bold mb-4">Edit Student Details</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border w-full px-3 py-2 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border w-full px-3 py-2 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Roll No</label>
            <input
              type="text"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              className="border w-full px-3 py-2 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="border w-full px-3 py-2 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Class</label>
            <select
              name="schoolClassId"
              value={formData.schoolClassId}
              onChange={handleChange}
              className="border w-full px-3 py-2 rounded-md"
              required
            >
              <option value="">Select Class</option>
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
