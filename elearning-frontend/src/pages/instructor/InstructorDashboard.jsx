import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import StatCard from '../../components/common/StatCard';
import EmptyState from '../../components/common/EmptyState';
import { courseService } from '../../services/courseService';
import { courseBannerColor, formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    courseService.getInstructorCourses()
      .then(res => setCourses(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalStudents = courses.reduce((s, c) => s + (c.enrollmentCount || 0), 0);

  return (
    <DashboardLayout title="Instructor Dashboard">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name} 👋</h1>
        <p className="page-subtitle">Here's an overview of your teaching activity.</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 28 }}>
        <StatCard icon="📘" label="Your Courses" value={courses.length} colorClass="stat-icon-blue" />
        <StatCard icon="👥" label="Total Students" value={totalStudents} colorClass="stat-icon-green" />
        <StatCard icon="⭐" label="Active Courses" value={courses.length} colorClass="stat-icon-purple" />
      </div>

      <div className="flex-between mb-4">
        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>Your Courses</h2>
        <Link to="/instructor/create" className="btn btn-primary btn-sm">➕ New Course</Link>
      </div>

      {loading && <Spinner />}

      {!loading && courses.length === 0 && (
        <EmptyState icon="📘" title="No courses yet"
          desc="Create your first course to start teaching."
          action={<Link to="/instructor/create" className="btn btn-primary">Create Course</Link>} />
      )}

      {!loading && (
        <div className="course-grid">
          {courses.map(course => {
            const { emoji, color } = courseBannerColor(course.id);
            return (
              <div key={course.id} className="course-card">
                <div className="course-card-banner" style={{ background: color }}>{emoji}</div>
                <div className="course-card-body">
                  <div className="course-card-title">{course.title}</div>
                  <p className="course-card-desc">{course.description}</p>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className="badge badge-blue">👥 {course.enrollmentCount} students</span>
                  </div>
                </div>
                <div className="course-card-footer flex-between">
                  <Link to={`/instructor/courses/${course.id}/students`} className="btn btn-ghost btn-sm">Students</Link>
                  <Link to={`/instructor/courses/${course.id}/grades`} className="btn btn-primary btn-sm">Grades</Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
