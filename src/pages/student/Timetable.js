import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getStudentProfile, getSchedulesByClass } from "../../service/api";

export default function Timetable() {
  const { user } = useAuth(); 
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchTimetable = async () => {
      try {
        const profileRes = await getStudentProfile(user.id);
        const classId = profileRes.data.schoolClass?.id;

        if (!classId) {
          console.error("Class ID not found for student");
          setLoading(false);
          return;
        }

        const schedulesRes = await getSchedulesByClass(classId);
        const schedules = schedulesRes.data;

        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
        const grouped = days.map((day) => {
          const daySchedules = schedules.filter((s) => s.day === day);
          const periods = Array.from({ length: 6 }, (_, i) => {
            const periodData = daySchedules[i];
            return periodData
              ? { subject: periodData.subject.name, teacher: periodData.teacher.user.name }
              : null;
          });
          return { day, periods };
        });

        setTimetable(grouped);
      } catch (err) {
        console.error("Error fetching timetable:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, [user]);

  if (loading) return <p className="p-4">Loading timetable...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">Class Timetable</h2>
      <table className="border-collapse border border-gray-400 w-full text-center">
        <thead>
          <tr>
            <th className="border border-gray-400 px-2">Day / Period</th>
            {[1, 2, 3, 4, 5, 6].map((p) => (
              <th key={p} className="border border-gray-400 px-2">Period {p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {timetable.map((day) => (
            <tr key={day.day}>
              <td className="border border-gray-400 px-2 font-bold">{day.day}</td>
              {day.periods.map((p, i) => (
                <td key={i} className="border border-gray-400 px-2">
                  {p ? `${p.subject} (${p.teacher})` : "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

