import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login"; 


// Layouts
import AdminLayout from "./pages/admin/AdminLayout";
import TeacherLayout from "./pages/teacher/TeacherLayout";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageTeachers from "./pages/admin/ManageTeachers";
import ManageClasses from "./pages/admin/ManageClasses";
import Reports from "./pages/admin/Reports";
import Announcements from "./pages/admin/Announcements";

// Teacher Pages
import TimeTable from "./pages/teacher/TimeTable";
import AttendancePage from "./pages/teacher/AttendancePage";
import AssignmentsPage from "./pages/teacher/AssignmentsPage";
import GradesPage from "./pages/teacher/GradesPage";
import TeacherAnnouncements from "./pages/teacher/TeacherAnnouncement";


import Attendance from "./pages/student/Attendance";
import Grade from "./pages/student/Grade";
import StudentDashboard from "./pages/student/StudentDashboard";
import Timetable from "./pages/student/Timetable";
import Profile from "./pages/student/Profile";
import Announcement from "./pages/student/Announcement";
import Assignment from "./pages/student/Assignment";

function App() {
  return (
    

    <AuthProvider>
      <Routes>
                <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<ManageStudents />} />
          <Route path="teachers" element={<ManageTeachers />} />
          <Route path="classes" element={<ManageClasses />} />
          <Route path="reports" element={<Reports />} />
          <Route path="announcements" element={<Announcements />} />
        </Route>

        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="TEACHER">
              <TeacherLayout />
            </ProtectedRoute>
          }
        >
          <Route path="timetable" element={<TimeTable />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="assignments" element={<AssignmentsPage />} />
          <Route path="grades" element={<GradesPage />} />
          <Route path="teacherannouncements" element={<TeacherAnnouncements />} />

        </Route>

        <Route
          path="/student"
          element={
            <ProtectedRoute role="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="timetable" element={<Timetable />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="profile" element={<Profile />} />
          <Route path="grades" element={<Grade />} />
          <Route path="announcement" element={<Announcement />} />
          <Route path="assignment" element={<Assignment />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
