import React, { useEffect, useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from "date-fns";
import { useAuth } from "../../context/AuthContext";
import { getAttendanceByStudentId, getStudentProfile } from "../../service/api";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const StudentAttendance = () => {
  const { user } = useAuth();
  const [attendanceList, setAttendanceList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchAttendance = async () => {
      try {
        let studentId = user.studentId;

        if (!studentId) {
          const res = await getStudentProfile(user.id);
          studentId = res.data.id;
        }

        const attendanceRes = await getAttendanceByStudentId(studentId);
        setAttendanceList(attendanceRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [user]);

  if (loading) return <p>Loading attendance...</p>;

  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const attendanceMap = {};
  attendanceList.forEach((a) => {
    const dateStr = typeof a.date === "string" ? a.date : format(new Date(a.date), "yyyy-MM-dd");
    attendanceMap[dateStr] = a.present ? "P" : "A";
  });

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Attendance - {format(today, "MMMM yyyy")}</h2>
      <table className="border-collapse border border-gray-300 w-full text-center">
        <thead>
          <tr>
            {daysOfWeek.map((day) => (
              <th key={day} className="border border-gray-300 p-2">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: Math.ceil((monthDays.length + getDay(monthStart)) / 7) }).map((_, weekIndex) => (
            <tr key={weekIndex}>
              {Array.from({ length: 7 }).map((_, dayIndex) => {
                const dateIndex = weekIndex * 7 + dayIndex - getDay(monthStart);
                const day = monthDays[dateIndex];
                if (!day) return <td key={dayIndex} className="border border-gray-300 p-2"></td>;

                const dateStr = format(day, "yyyy-MM-dd");
                const status = attendanceMap[dateStr] || "-";
                const bgColor =
                  status === "P" ? "bg-green-200" : status === "A" ? "bg-red-200" : "";

                return (
                  <td key={dayIndex} className={`border border-gray-300 p-2 ${bgColor}`}>
                    {format(day, "d")}
                    <br />
                    {status}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentAttendance;
