import React, { useEffect, useState } from "react";
import { getAllClasses } from "../../service/api"; 
import { getExamResultsByClass } from "../../service/api";
const ExamReport = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 
  useEffect(() => {
    getAllClasses()
      .then((res) => {
        setClasses(res.data || []);
        if (res.data && res.data.length > 0) {
          setSelectedClass(res.data[0].name); 
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load classes");
      });
  }, []);

  useEffect(() => {
    if (!selectedClass) return;

    setLoading(true);
    getExamResultsByClass(selectedClass)
      .then((res) => {
        setResults(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load exam results");
        setLoading(false);
      });
  }, [selectedClass]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Exam Report</h1>

      {/* Class dropdown */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Select Class:</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          {classes.map((cls) => (
            <option key={cls.id} value={cls.name}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Error message */}
      {error && <div className="text-red-600 mb-4">{error}</div>}

      {/* Results table */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="w-full border-collapse border">
          <thead>
            <tr>
              <th className="border px-2 py-1">Student</th>
              <th className="border px-2 py-1">Subject</th>
              <th className="border px-2 py-1">Marks</th>
              <th className="border px-2 py-1">Grade</th>
            </tr>
          </thead>
          <tbody>
            {results && results.length > 0 ? (
              results.map((r) => (
                <tr key={r.id}>
                  <td className="border px-2 py-1">{r.student?.user?.name || "N/A"}</td>
                  <td className="border px-2 py-1">{r.subject?.name || "N/A"}</td>
                  <td className="border px-2 py-1">{r.marks ?? "N/A"}</td>
                  <td className="border px-2 py-1">{r.grade || "N/A"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ExamReport;
