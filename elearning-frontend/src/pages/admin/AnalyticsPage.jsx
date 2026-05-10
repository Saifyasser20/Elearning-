import { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import StatCard from '../../components/common/StatCard';
import { analyticsService } from '../../services/analyticsService';
import { formatDate } from '../../utils/helpers';

export default function AnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    analyticsService.getStats()
      .then(res => setStats(res.data))
      .catch(() => setError('Failed to load analytics.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="Analytics">
      <div className="page-header">
        <h1 className="page-title">Platform Analytics</h1>
        <p className="page-subtitle">Overview of platform-wide statistics and trends.</p>
      </div>

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && stats && (
        <>
          {/* KPI cards */}
          <div className="stats-grid" style={{ marginBottom: 28 }}>
            <StatCard icon="👥" label="Total Users" value={stats.totalUsers} colorClass="stat-icon-blue" />
            <StatCard icon="🎓" label="Students" value={stats.totalStudents} colorClass="stat-icon-green" />
            <StatCard icon="👨‍🏫" label="Instructors" value={stats.totalInstructors} colorClass="stat-icon-purple" />
            <StatCard icon="📚" label="Courses" value={stats.totalCourses} colorClass="stat-icon-orange" />
          </div>
          <div style={{ marginBottom: 28 }}>
            <StatCard icon="📋" label="Total Enrollments" value={stats.totalEnrollments} colorClass="stat-icon-blue" />
          </div>

          {/* Rate cards */}
          <div className="grid-3" style={{ marginBottom: 28 }}>
            <div className="card text-center">
              <div style={{ fontSize: 32, fontWeight: 800, color: '#2563eb' }}>
                {stats.totalCourses > 0 ? (stats.totalEnrollments / stats.totalCourses).toFixed(1) : '0'}
              </div>
              <div className="stat-label">Avg. Students per Course</div>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: 32, fontWeight: 800, color: '#059669' }}>
                {stats.totalInstructors > 0 ? (stats.totalCourses / stats.totalInstructors).toFixed(1) : '0'}
              </div>
              <div className="stat-label">Avg. Courses per Instructor</div>
            </div>
            <div className="card text-center">
              <div style={{ fontSize: 32, fontWeight: 800, color: '#7c3aed' }}>
                {stats.totalStudents > 0 ? Math.round((stats.totalEnrollments / stats.totalStudents) * 10) / 10 : '0'}
              </div>
              <div className="stat-label">Avg. Courses per Student</div>
            </div>
          </div>

          {/* Tables */}
          <div className="grid-2">
            <div className="card">
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>🔥 Top 5 Courses by Enrollment</h3>
              {stats.mostPopularCourses?.length === 0
                ? <p className="text-muted">No data available.</p>
                : <div className="table-wrap">
                    <table className="table">
                      <thead><tr><th>Rank</th><th>Course</th><th>Instructor</th><th>Students</th></tr></thead>
                      <tbody>
                        {stats.mostPopularCourses?.map((c, i) => (
                          <tr key={c.courseId}>
                            <td style={{ fontWeight: 700, color: i === 0 ? '#d97706' : '#94a3b8' }}>#{i + 1}</td>
                            <td style={{ fontWeight: 600 }}>{c.title}</td>
                            <td style={{ color: '#64748b' }}>{c.instructorName}</td>
                            <td><span className="badge badge-blue">{c.enrollmentCount}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>🕐 10 Most Recent Enrollments</h3>
              {stats.recentEnrollments?.length === 0
                ? <p className="text-muted">No enrollments yet.</p>
                : <div className="table-wrap">
                    <table className="table">
                      <thead><tr><th>Student</th><th>Course</th><th>Date</th></tr></thead>
                      <tbody>
                        {stats.recentEnrollments?.map((e, i) => (
                          <tr key={i}>
                            <td style={{ fontWeight: 600 }}>👤 {e.studentName}</td>
                            <td style={{ color: '#64748b' }}>{e.courseTitle}</td>
                            <td style={{ color: '#94a3b8', fontSize: 12 }}>{formatDate(e.enrollmentDate)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
