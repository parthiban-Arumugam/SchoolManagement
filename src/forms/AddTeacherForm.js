import React, { useState, useEffect } from "react";
import { 
  createUser, 
  createTeacher, 
  updateUser, 
  updateTeacher, 
  getAllSubjects 
} from "../service/api";

export default function AddTeacherForm({ teacherData, onSuccess, onClose }) {
  const isEdit = !!teacherData;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [subject, setSubject] = useState(null);
  const [gender, setGender] = useState("MALE");
  const [password, setPassword] = useState("");
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await getAllSubjects();
        setSubjects(res.data);
      } catch (err) {
        console.error("Failed to fetch subjects:", err);
      }
    };
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (isEdit && teacherData) {
      setName(teacherData.user.name || "");
      setEmail(teacherData.user.email || "");
      setPhone(teacherData.user.phone || "");
      setDepartment(teacherData.department || "");
      setSubject(teacherData.subject || null);
      setGender(teacherData.user.gender || "MALE");
    }
  }, [teacherData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!subject) {
        alert("Please select a subject");
        return;
      }

      if (isEdit) {
        await updateUser(teacherData.user.id, { name, email, phone, gender });
        await updateTeacher(teacherData.id, { department, subject: { id: subject.id } });
      } else {
        const userRes = await createUser({
          name,
          email,
          phone,
          password,
          role: "TEACHER",
          gender
        });

        await createTeacher({
          user: { id: userRes.data.id },
          department,
          subject: { id: subject.id }
        });
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error("Failed to save teacher:", err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">
          {isEdit ? "Edit Teacher" : "Add New Teacher"}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border p-2 rounded col-span-2"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border p-2 rounded col-span-2"
          />
          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="border p-2 rounded"
          />
          {!isEdit && (
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border p-2 rounded"
            />
          )}
          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
            className="border p-2 rounded"
          />
          <select
            value={subject?.id || ""}
            onChange={(e) => setSubject(subjects.find(s => s.id === parseInt(e.target.value)))}
            required
            className="border p-2 rounded"
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          <div className="flex justify-end gap-2 col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {isEdit ? "Save" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
