import React, { useEffect, useState } from "react";
import {
  getAllClasses,
  getStudentsByClass,
  getAllSubjects,
} from "../../service/api";
import axios from "axios";

const ExamResultsPage = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [results, setResults] = useState({}); 

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await getAllClasses();
        setClasses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await getAllSubjects();
        setSubjects(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      const fetchStudents = async () => {
        try {
          const res = await getStudentsByClass(selectedClass);
          setStudents(res.data);
          const initResults = {};
          res.data.forEach((s) => {
            initResults[s.id] = { subject: subjects[0]?.name || "", marks: "", grade: "" };
          });
          setResults(initResults);
        } catch (err) {
          console.error(err);
        }
      };
      fetchStudents();
    }
  }, [selectedClass, subjects]);

  const handleChange = (studentId, field, value) => {
    setResults((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], [field]: value },
    }));
  };

  const handleSubmit = async () => {
    try {
      const resultsList = students.map((s) => ({
        student: { id: s.id },
        ...results[s.id],
      }));
      await axios.post("http://localhost:8080/examresults/mark", resultsList);
      alert("Exam results submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error submitting exam results");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Enter Exam Results</h1>

      {/* Class Selector */}
      <select
        className="border p-2 mb-4 w-full"
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        <option value="">Select Class</option>
        {classes.map((cls) => (
          <option key={cls.id} value={cls.name}>
            {cls.name}
          </option>
        ))}
      </select>

      {/* Students List */}
      {students.length > 0 && (
        <div className="border rounded p-4 max-h-96 overflow-y-scroll">
          {students.map((s) => (
            <div
              key={s.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2"
            >
              <span className="w-1/4">{s.user.name}</span>

              {/* Subject Dropdown */}
              <select
                className="border p-1 w-1/4"
                value={results[s.id].subject}
                onChange={(e) => handleChange(s.id, "subject", e.target.value)}
              >
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Marks"
                className="border p-1 w-1/6"
                value={results[s.id].marks}
                onChange={(e) => handleChange(s.id, "marks", e.target.value)}
              />
              <input
                type="text"
                placeholder="Grade"
                className="border p-1 w-1/6"
                value={results[s.id].grade}
                onChange={(e) => handleChange(s.id, "grade", e.target.value)}
              />
            </div>
          ))}
        </div>
      )}

      {/* Submit Button */}
      {students.length > 0 && (
        <button
          className="bg-green-500 text-white px-4 py-2 mt-4 rounded"
          onClick={handleSubmit}
        >
          Submit Results
        </button>
      )}
    </div>
  );
};

export default ExamResultsPage;
