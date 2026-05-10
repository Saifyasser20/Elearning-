import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { enrollmentService } from '../../services/enrollmentService';
import { formatDate, courseBannerColor, getLetterGrade, getGradeClass } from '../../utils/helpers';

export default function MyCoursesPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    enrollmentService.getMyEnrollments()
      .then(res => setEnrollments(res.data))
      .catch(() => setError('Failed to load your courses.'))
      .finally(() => setLoading(false));
  }, []);

  const completed = enrollments.filter(e => e.isCompleted).length;
  const inProgress = enrollments.length - completed;

  return (
    <DashboardLayout title="My Courses">
      <div className="page-header">
        <h1 className="page-title">My Courses</h1>
        <p className="page-subtitle">All courses you are enrolled in</p>
      </div>

      {enrollments.length > 0 && (
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(2,1fr)', marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon stat-icon-blue">📚</div>
            <div><div className="stat-value">{enrollments.length}</div><div className="stat-label">Total Enrolled</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-orange">⏳</div>
            <div><div className="stat-value">{inProgress}</div><div className="stat-label">In Progress</div></div>
          </div>
        </div>
      )}

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && enrollments.length === 0 && (
        <EmptyState icon="📚" title="No courses yet"
          desc="You haven't enrolled in any courses."
          action={<Link to="/courses" className="btn btn-primary">Browse Courses</Link>} />
      )}

      {!loading && !error && (
        <div className="course-grid">
          {enrollments.map(e => {
            const { emoji, color } = courseBannerColor(e.courseId);
            const letter = e.letterGrade || getLetterGrade(e.grade);
            return (
              <div key={e.id} className="course-card">
                <div className="course-card-banner" style={{ background: color }}>{emoji}</div>
                <div className="course-card-body">
                  <div className="course-card-title">{e.courseTitle}</div>
                  <p className="course-card-desc">{e.courseDescription}</p>
                  <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>
                    👨‍🏫 {e.instructorName}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {e.isCompleted
                      ? <span className="badge badge-green">✅ Completed</span>
                      : <span className="badge badge-blue">⏳ In Progress</span>}
                    {letter !== 'N/A' && (
                      <span className={`badge ${letter === 'A' ? 'badge-green' : letter === 'F' ? 'badge-red' : 'badge-blue'}`}>
                        Grade: {letter}
                      </span>
                    )}
                  </div>
                </div>
                <div className="course-card-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>Enrolled {formatDate(e.enrollmentDate)}</span>
                  <Link to={`/courses/${e.courseId}`} className="btn btn-ghost btn-sm">View →</Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
