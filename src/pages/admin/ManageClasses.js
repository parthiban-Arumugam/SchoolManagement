import React, { useEffect, useState } from "react";
import {
  getAllClasses,
  getAllSubjects,
  getAllTeachers,
  saveSchedules,
} from "../../service/api";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const periods = [
  "Period 1",
  "Period 2",
  "Period 3",
  "Period 4",
  "Period 5",
  "Period 6",
];

export default function ClassTimetable() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState({});

  // Fetch dropdown data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [classRes, subjectRes, teacherRes] = await Promise.all([
          getAllClasses(),
          getAllSubjects(),
          getAllTeachers(),
        ]);
        setClasses(classRes.data);
        setSubjects(subjectRes.data);
        setTeachers(teacherRes.data);
      } catch (err) {
        console.error("Error fetching dropdown data:", err);
      }
    };
    fetchData();
  }, []);

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setTimetable({});
  };

  const handleChange = (day, period, field, value) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [period]: {
          ...prev[day]?.[period],
          [field]: value,
        },
      },
    }));
  };

  const handleSave = async () => {
    try {
      // Convert timetable object to array for backend
      const schedules = [];
      for (const day of days) {
        for (const period of periods) {
          const entry = timetable[day]?.[period];
          if (entry?.subjectId && entry?.teacherId) {
            schedules.push({
              day: day,
              startTime: "09:00:00", // you can adjust dynamically if needed
              endTime: "10:00:00", // same here
              schoolClass: {
                id: classes.find((c) => c.name === selectedClass)?.id,
              },
              subject: { id: Number(entry.subjectId) },
              teacher: { id: Number(entry.teacherId) },
            });
          }
        }
      }

      if (schedules.length === 0) {
        alert("Please fill in at least one subject & teacher before saving.");
        return;
      }

      const res = await saveSchedules(schedules);
      alert("Timetable saved successfully!");
      console.log("Saved:", res.data);
    } catch (err) {
      console.error("Error saving timetable:", err);
      alert("Failed to save timetable.");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Class Timetable</h1>

      {/* Class Dropdown */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Select Class:</label>
        <select
          className="border p-2 rounded"
          value={selectedClass}
          onChange={handleClassChange}
        >
          <option value="">--Select Class--</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.name}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Timetable */}
      {selectedClass && (
        <div className="overflow-auto">
          <table className="table-auto border-collapse border border-gray-400 w-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Period</th>
                {days.map((day) => (
                  <th key={day} className="border p-2">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.map((period) => (
                <tr key={period} className="text-center">
                  <td className="border p-2 font-semibold">{period}</td>
                  {days.map((day) => {
                    const selectedSubjectId =
                      timetable[day]?.[period]?.subjectId || "";
                    const filteredTeachers = teachers.filter(
                      (t) => t.subject?.id === Number(selectedSubjectId)
                    );

                    return (
                      <td key={day} className="border p-2">
                        {/* Subject Dropdown */}
                        <select
                          className="border p-1 mb-1 rounded w-full"
                          value={selectedSubjectId}
                          onChange={(e) =>
                            handleChange(
                              day,
                              period,
                              "subjectId",
                              e.target.value
                            )
                          }
                        >
                          <option value="">--Select Subject--</option>
                          {subjects.map((subj) => (
                            <option key={subj.id} value={subj.id}>
                              {subj.name}
                            </option>
                          ))}
                        </select>

                        {/* Teacher Dropdown */}
                        <select
                          className="border p-1 rounded w-full"
                          value={timetable[day]?.[period]?.teacherId || ""}
                          onChange={(e) =>
                            handleChange(
                              day,
                              period,
                              "teacherId",
                              e.target.value
                            )
                          }
                          disabled={!selectedSubjectId}
                        >
                          <option value="">
                            {selectedSubjectId
                              ? "--Select Teacher--"
                              : "Select subject first"}
                          </option>
                          {filteredTeachers.map((teacher) => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.user?.name}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={handleSave}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save Timetable
          </button>
        </div>
      )}
    </div>
  );
}
