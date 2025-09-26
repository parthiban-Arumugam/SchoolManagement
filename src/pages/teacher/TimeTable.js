import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getTeacherByUserId, getSchedulesByTeacher } from "../../service/api";

export default function Timetable() {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(true);

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const organizeSchedules = (schedules) => {
    const table = {};
    daysOfWeek.forEach((day) => (table[day] = []));

    schedules
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
      .forEach((s) => {
        table[s.day].push({
          className: s.schoolClass?.name,
          subject: s.subject?.name,
        });
      });

    return table;
  };

  useEffect(() => {
    if (!user?.id) return;

    getTeacherByUserId(user.id)
      .then((res) => getSchedulesByTeacher(res.data.id))
      .then((res) => {
        setTimetable(organizeSchedules(res.data));
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [user]);

  if (loading) return <p>Loading timetable...</p>;

  const maxPeriods = Math.max(
    ...Object.values(timetable).map((dayPeriods) => dayPeriods.length)
  );

  return (
    <div className="bg-white p-6 rounded shadow overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">My Timetable</h2>

      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">Day</th>
            {[...Array(maxPeriods)].map((_, i) => (
              <th key={i} className="border px-4 py-2">
                Period {i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {daysOfWeek.map((day) => (
            <tr key={day}>
              <td className="border px-4 py-2 font-bold">{day}</td>
              {Array.from({ length: maxPeriods }).map((_, i) => {
                const period = timetable[day][i];
                return (
                  <td key={i} className="border px-4 py-2 text-center">
                    {period ? `${period.className} - ${period.subject}` : "-"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
