import React, { useEffect, useState } from "react";
import { getStudentProfile, getExamResultsByStudent } from "../../service/api";
import { useAuth } from "../../context/AuthContext";

export default function StudentExamResults() {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      if (!user) {
        setError("Please login to view results.");
        setLoading(false);
        return;
      }

      try {
        const profileRes = await getStudentProfile(user.id);
        const studentId = profileRes.data.id;

        if (!studentId) {
          setError("Student ID not found.");
          setLoading(false);
          return;
        }

        const resultsRes = await getExamResultsByStudent(studentId);
        setResults(resultsRes.data); 
      } catch (err) {
        console.error(err);
        setError("Failed to fetch exam results.");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  if (loading) return <p>Loading exam results...</p>;
  if (error) return <p>{error}</p>;
  if (!results.length) return <p>No exam results found.</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Exam Results</h2>
      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Subject</th>
            <th className="border px-4 py-2">Marks</th>
            <th className="border px-4 py-2">Grade</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.id}>
              <td className="border px-4 py-2">{result.subject || "-"}</td>
              <td className="border px-4 py-2">{result.marks}</td>
              <td className="border px-4 py-2">{result.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
