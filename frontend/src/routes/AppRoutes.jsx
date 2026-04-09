import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import LandingPage from '../pages/LandingPage';
import ActionSelectorPage from '../pages/ActionSelectorPage';
import StudentLoginPage from '../pages/StudentLoginPage';
import StudentSignupPage from '../pages/StudentSignupPage';
import TeacherLoginPage from '../pages/TeacherLoginPage';

// Student Pages
import StudentHomePage from '../pages/StudentHomePage';
import StudentCoursesPage from '../pages/StudentCoursesPage';
import StudentCourseDetailPage from '../pages/StudentCourseDetailPage';
import StudentProfilePage from '../pages/StudentProfilePage';
import StudentQuizzesPage from '../pages/StudentQuizzesPage';
import QuizDetailPage from '../pages/QuizDetailPage';
import StudentAssignmentsPage from '../pages/StudentAssignmentsPage';

// Teacher Pages
import TeacherHomePage from '../pages/TeacherHomePage';
import TeacherCoursesPage from '../pages/TeacherCoursesPage';
import TeacherClassDashboard from '../pages/TeacherClassDashboard';
import TeacherAnnouncementsPage from '../pages/TeacherAnnouncementsPage';
import PostAnnouncementPage from '../pages/PostAnnouncementPage';
import TeacherAssignmentHubPage from '../pages/TeacherAssignmentHubPage';
import CreateAssignmentPage from '../pages/CreateAssignmentPage';
import TeacherMaterialsPage from '../pages/TeacherMaterialsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth-selector" element={<ActionSelectorPage />} />
      <Route path="/login" element={<RoleRedirectLogin />} />
      <Route path="/signup" element={<StudentSignupPage />} />
      <Route path="/login/student" element={<StudentLoginPage />} />
      <Route path="/login/teacher" element={<TeacherLoginPage />} />

      {/* Student Portal */}
      <Route path="/student/home" element={<StudentHomePage />} />
      <Route path="/student/courses" element={<StudentCoursesPage />} />
      <Route path="/student/course/:id" element={<StudentCourseDetailPage />} />
      <Route path="/student/profile" element={<StudentProfilePage />} />
      <Route path="/student/quizzes" element={<StudentQuizzesPage />} />
      <Route path="/student/quiz/:id" element={<QuizDetailPage />} />
      <Route path="/student/assignments" element={<StudentAssignmentsPage />} />

      {/* Teacher Portal */}
      <Route path="/teacher/home" element={<TeacherHomePage />} />
      <Route path="/teacher/courses" element={<TeacherCoursesPage />} />
      <Route path="/teacher/class/:id" element={<TeacherClassDashboard />} />
      <Route path="/teacher/class/:id/announcements" element={<TeacherAnnouncementsPage />} />
      <Route path="/teacher/class/:id/announcements/new" element={<PostAnnouncementPage />} />
      <Route path="/teacher/class/:id/assignments" element={<TeacherAssignmentHubPage />} />
      <Route path="/teacher/class/:id/assignments/new" element={<CreateAssignmentPage />} />
      <Route path="/teacher/class/:id/resources" element={<TeacherMaterialsPage />} />

      {/* Compatibility Routes */}
      <Route path="/teacher/assignments" element={<Navigate to="/teacher/class/IT2130/assignments" replace />} />
      <Route path="/teacher/quizzes" element={<Navigate to="/teacher/class/IT2130" replace />} />
      <Route path="/teacher/profile" element={<Navigate to="/teacher/home" replace />} />
      <Route path="/student/class/:id" element={<RoleRedirectStudentClass />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Helper to redirect to correct login based on search params
const RoleRedirectLogin = () => {
    const params = new URLSearchParams(window.location.search);
    const role = params.get('role');
    if (role === 'teacher') return <TeacherLoginPage />;
    return <StudentLoginPage />;
}

const RoleRedirectStudentClass = () => {
  const parts = window.location.pathname.split('/');
  const classId = parts[parts.length - 1] || 'IT2130';
  return <Navigate to={`/student/course/${classId}`} replace />;
};

export default AppRoutes;
