import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

// Auth & Users
export const loginUser = (data) => API.post("/users/login", data);   
export const createUser = (data) => API.post("/users", data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const getUser = (id) => API.get(`/users/${id}`);               

// Students
export const getAllStudents = () => API.get("/students");
export const getStudent = (id) => API.get(`/students/${id}`);
export const createStudent = (data) => API.post("/students", data);

export const updateStudent = (userId, data) => API.put(`/students/profile/${userId}`, data);

export const deleteStudent = (id) => API.delete(`/students/${id}`);
export const getStudentProfile = (userId) => API.get(`/students/profile/${userId}`);
export const updateStudentProfile = (userId, data) => API.put(`/students/profile/${userId}`, data);

// Teachers
export const getAllTeachers = () => API.get("/teachers");
export const getTeacher = (id) => API.get(`/teachers/${id}`);
export const createTeacher = (data) => API.post("/teachers", data);
export const updateTeacher = (id, data) => API.put(`/teachers/${id}`, data);
export const deleteTeacher = (id) => API.delete(`/teachers/${id}`);
export const getTeacherByUserId = (userId) =>axios.get(`http://localhost:8080/teachers/${userId}`);

// Announcements
export const getAllAnnouncements = () => API.get("/admin/announcement");
export const getAnnouncement = (id) => API.get(`/announcement/${id}`);
export const createAnnouncement = (data) => API.post("/announcement", data);
export const updateAnnouncement = (id, data) => API.put(`/announcement/${id}`, data);
export const deleteAnnouncement = (id) => API.delete(`/admin/announcement/${id}`);


// Schedules
export const getAllSchedules = () => API.get("/admin/schedules");
export const createSchedule = (data) => API.post("/admin/schedules", data);
export const updateSchedule = (id, data) => API.put(`/admin/schedules/${id}`, data);
export const deleteSchedule = (id) => API.delete(`/admin/schedules/${id}`);
export const getSchedulesByClass = (classId) => API.get(`/admin/schedules/class/${classId}`);
export const getSchedulesByTeacher = (teacherId) =>API.get(`/admin/schedules/teacher/${teacherId}`);

export const getAllClasses = () => API.get("/admin/classes");
export const getAllSubjects = () => API.get("/admin/subjects");
export const saveSchedules = (data) => API.post("/admin/schedules", data);

// Assignments
export const getAllAssignmentsByTeacher = (teacherId) => API.get(`/assignments/teacher/${teacherId}`);
export const createAssignment = (teacherId, classId, data) => API.post(`/assignments/teacher/${teacherId}/class/${classId}`, data);
export const deleteAssignment = (id) => API.delete(`/assignments/${id}`);
export const getAssignmentsByClass = (classId) =>API.get(`/assignments/class/${classId}`);

// Attendance
export const getAttendanceByStudentId = (studentId) => API.get(`/attendance/student/${studentId}`);
export const getStudentsByClass = (className) => API.get(`/attendance/class/${className}`);
export const markAttendance = (attendanceList) => API.post("/attendance/mark", attendanceList);
export const getAttendanceByClassAndDate = (className, date) => API.get(`/attendance/class/${className}/date/${date}`);

// Exam Results
export const getExamResultsByStudent = (studentId) => API.get(`/examresults/student/${studentId}`);
export const getExamResultsByClass = (className) => API.get(`/examresults/class/${className}`);
export const saveExamResult = (data) => API.post("/examresults", data);
export const deleteExamResult = (id) => API.delete(`/examresults/${id}`);

export default API;
