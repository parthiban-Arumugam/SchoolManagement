import React, { useState, useEffect } from "react";
import {
  createUser,
  createStudent,
  updateUser,
  updateStudent,
  getAllClasses,
} from "../service/api";

export default function AddStudentForm({ studentData, onSuccess, onClose }) {
  const isEdit = !!studentData;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("MALE");
  const [password, setPassword] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [address, setAddress] = useState("");
  const [schoolClass, setSchoolClass] = useState(null);
  const [classes, setClasses] = useState([]);

  // fetch all classes
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await getAllClasses();
        setClasses(res.data);
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      }
    };
    fetchClasses();
  }, []);

  // pre-fill when editing
  useEffect(() => {
    if (isEdit && studentData) {
      setName(studentData.user?.name || "");
      setEmail(studentData.user?.email || "");
      setPhone(studentData.user?.phone || "");
      setGender(studentData.user?.gender || "MALE");
      setRollNo(studentData.rollNo || "");
      setAddress(studentData.address || "");
      setSchoolClass(studentData.schoolClass || null);
    }
  }, [studentData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!schoolClass) {
        alert("Please select a class");
        return;
      }

      if (isEdit) {
        // Update user
        await updateUser(studentData.user.id, { name, email, phone, gender });
        // Update student
        await updateStudent(studentData.id, {
          rollNo,
          address,
          schoolClass: { id: schoolClass.id },
        });
      } else {
        // Create new user
        const userRes = await createUser({
          name,
          email,
          phone,
          password,
          role: "STUDENT",
          gender,
        });

        // Create new student
        await createStudent({
          user: { id: userRes.data.id },
          rollNo,
          address,
          schoolClass: { id: schoolClass.id },
        });
      }

      onSuccess();
      onClose();
    } catch (err) {
      console.error("Failed to save student:", err);
      alert("Error saving student.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">
          {isEdit ? "Edit Student" : "Add New Student"}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3">
          {/* Name */}
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border p-2 rounded col-span-2"
          />
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border p-2 rounded col-span-2"
          />
          {/* Phone */}
          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="border p-2 rounded"
          />
          {/* Password only for add */}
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
          {/* Roll No */}
          <input
            type="text"
            placeholder="Roll No"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            required
            className="border p-2 rounded"
          />
          {/* Address */}
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="border p-2 rounded col-span-2"
          />
          {/* Class Select */}
          <select
            value={schoolClass?.id || ""}
            onChange={(e) =>
              setSchoolClass(classes.find((c) => c.id === parseInt(e.target.value)))
            }
            required
            className="border p-2 rounded col-span-2"
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {/* Gender */}
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          {/* Buttons */}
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
