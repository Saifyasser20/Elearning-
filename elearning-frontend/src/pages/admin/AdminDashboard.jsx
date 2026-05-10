import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import StatCard from '../../components/common/StatCard';
import { analyticsService } from '../../services/analyticsService';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    analyticsService.getStats()
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="page-header">
        <h1 className="page-title">Welcome, {user?.name} 👋</h1>
        <p className="page-subtitle">Platform administration overview.</p>
      </div>

      {loading && <Spinner />}

      {!loading && stats && (
        <>
          <div className="stats-grid">
            <StatCard icon="👥" label="Total Users" value={stats.totalUsers} colorClass="stat-icon-blue" />
            <StatCard icon="🎓" label="Students" value={stats.totalStudents} colorClass="stat-icon-green" />
            <StatCard icon="👨‍🏫" label="Instructors" value={stats.totalInstructors} colorClass="stat-icon-purple" />
            <StatCard icon="📚" label="Courses" value={stats.totalCourses} colorClass="stat-icon-orange" />
          </div>

          <div style={{ marginBottom: 18 }}>
            <StatCard icon="📋" label="Total Enrollments" value={stats.totalEnrollments} colorClass="stat-icon-blue" />
          </div>

          <div className="grid-2" style={{ marginTop: 8 }}>
            {/* Popular Courses */}
            <div className="card">
              <div className="flex-between mb-4">
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>🔥 Most Popular Courses</h3>
                <Link to="/admin/courses" style={{ fontSize: 12, color: '#2563eb' }}>View all →</Link>
              </div>
              {stats.mostPopularCourses?.length === 0 && <p className="text-muted">No data yet.</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {stats.mostPopularCourses?.map((c, i) => (
                  <div key={c.courseId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: '#f8fafc', borderRadius: 6 }}>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{i + 1}. {c.title}</span>
                      <div style={{ fontSize: 11, color: '#64748b' }}>👨‍🏫 {c.instructorName}</div>
                    </div>
                    <span className="badge badge-blue">👥 {c.enrollmentCount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Enrollments */}
            <div className="card">
              <div className="flex-between mb-4">
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>🕐 Recent Enrollments</h3>
                <Link to="/admin/users" style={{ fontSize: 12, color: '#2563eb' }}>View users →</Link>
              </div>
              {stats.recentEnrollments?.length === 0 && <p className="text-muted">No enrollments yet.</p>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {stats.recentEnrollments?.map((e, i) => (
                  <div key={i} style={{ padding: '9px 12px', background: '#f8fafc', borderRadius: 6, fontSize: 13 }}>
                    <span style={{ fontWeight: 600 }}>👤 {e.studentName}</span>
                    <span style={{ color: '#64748b' }}> enrolled in </span>
                    <span style={{ color: '#2563eb', fontWeight: 500 }}>{e.courseTitle}</span>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{formatDate(e.enrollmentDate)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card mt-6">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Quick Actions</h3>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/admin/create-instructor" className="btn btn-primary">👨‍🏫 Create Instructor</Link>
              <Link to="/admin/users" className="btn btn-ghost">👥 Manage Users</Link>
              <Link to="/admin/courses" className="btn btn-ghost">📚 Manage Courses</Link>
              <Link to="/admin/analytics" className="btn btn-ghost">📊 Analytics</Link>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
