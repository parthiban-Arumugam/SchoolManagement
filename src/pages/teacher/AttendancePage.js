import React, { useEffect, useState } from "react";
import {
  getAllClasses,
  getStudentsByClass,
  markAttendance,
  getAttendanceByClassAndDate,
} from "../../service/api";

export default function AttendanceSheet() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0]
  ); 
  const [attendance, setAttendance] = useState({}); 

  useEffect(() => {
    getAllClasses().then((res) => setClasses(res.data));
  }, []);

  useEffect(() => {
    if (selectedClass) {
      getStudentsByClass(selectedClass).then((res) => {
        setStudents(res.data);

        const initial = {};
        res.data.forEach((s) => (initial[s.id] = false));
        setAttendance(initial);

        getAttendanceByClassAndDate(selectedClass, attendanceDate).then(
          (attRes) => {
            attRes.data.forEach((att) => {
              initial[att.student.id] = att.present;
            });
            setAttendance({ ...initial });
          }
        );
      });
    } else {
      setStudents([]);
      setAttendance({});
    }
  }, [selectedClass, attendanceDate]);

  const handleToggle = (studentId) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const handleSubmit = () => {
    const attendanceList = students.map((s) => ({
      student: { id: s.id },
      date: attendanceDate,
      present: attendance[s.id],
    }));

    markAttendance(attendanceList)
      .then(() => alert("Attendance saved successfully!"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Mark Attendance</h2>

      <div className="mb-4">
        <label className="block mb-1">Select Class:</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="border p-2 w-full"
        >
          <option value="">-- Select Class --</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.name}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1">Select Date:</label>
        <input
          type="date"
          value={attendanceDate}
          onChange={(e) => setAttendanceDate(e.target.value)}
          className="border p-2 w-full"
        />
      </div>

      <div className="h-64 overflow-y-scroll border p-2 mb-4">
        {students.length === 0 && <p>No students found.</p>}
        {students.map((student) => (
          <div
            key={student.id}
            className="flex justify-between items-center mb-2 p-2 border-b"
          >
            <span>
              {student.user.name} ({student.rollNo})
            </span>
            <input
              type="checkbox"
              checked={attendance[student.id] || false}
              onChange={() => handleToggle(student.id)}
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Save Attendance
      </button>
    </div>
  );
}
