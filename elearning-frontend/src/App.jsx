import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Public
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Shared
import CoursesPage from './pages/student/CoursesPage';
import CourseDetailsPage from './pages/student/CourseDetailsPage';

// Student
import MyCoursesPage from './pages/student/MyCoursesPage';
import GradesPage from './pages/student/GradesPage';

// Instructor
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import CreateCoursePage from './pages/instructor/CreateCoursePage';
import InstructorCoursesPage from './pages/instructor/InstructorCoursesPage';
import CourseStudentsPage from './pages/instructor/CourseStudentsPage';
import GradeStudentsPage from './pages/instructor/GradeStudentsPage';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsersPage from './pages/admin/ManageUsersPage';
import CreateInstructorPage from './pages/admin/CreateInstructorPage';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import ManageCoursesPage from './pages/admin/ManageCoursesPage';

function RoleRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'Admin') return <Navigate to="/admin" replace />;
  if (user.role === 'Instructor') return <Navigate to="/instructor" replace />;
  return <Navigate to="/courses" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:id" element={<CourseDetailsPage />} />
      <Route path="/dashboard" element={<RoleRedirect />} />

      {/* Student */}
      <Route path="/my-courses" element={<ProtectedRoute roles={['Student']}><MyCoursesPage /></ProtectedRoute>} />
      <Route path="/grades" element={<ProtectedRoute roles={['Student']}><GradesPage /></ProtectedRoute>} />

      {/* Instructor */}
      <Route path="/instructor" element={<ProtectedRoute roles={['Instructor']}><InstructorDashboard /></ProtectedRoute>} />
      <Route path="/instructor/courses" element={<ProtectedRoute roles={['Instructor']}><InstructorCoursesPage /></ProtectedRoute>} />
      <Route path="/instructor/create" element={<ProtectedRoute roles={['Instructor']}><CreateCoursePage /></ProtectedRoute>} />
      <Route path="/instructor/courses/:id/students" element={<ProtectedRoute roles={['Instructor']}><CourseStudentsPage /></ProtectedRoute>} />
      <Route path="/instructor/courses/:id/grades" element={<ProtectedRoute roles={['Instructor']}><GradeStudentsPage /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute roles={['Admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={['Admin']}><ManageUsersPage /></ProtectedRoute>} />
      <Route path="/admin/courses" element={<ProtectedRoute roles={['Admin']}><ManageCoursesPage /></ProtectedRoute>} />
      <Route path="/admin/create-instructor" element={<ProtectedRoute roles={['Admin']}><CreateInstructorPage /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute roles={['Admin']}><AnalyticsPage /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
