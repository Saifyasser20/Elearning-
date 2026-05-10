import { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { enrollmentService } from '../../services/enrollmentService';
import { formatDate, getLetterGrade, getGradeClass } from '../../utils/helpers';

export default function GradesPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    enrollmentService.getMyEnrollments()
      .then(res => setEnrollments(res.data))
      .catch(() => setError('Failed to load grades.'))
      .finally(() => setLoading(false));
  }, []);

  const graded = enrollments.filter(e => e.grade !== null && e.grade !== undefined);
  const avg = graded.length
    ? Math.round(graded.reduce((s, e) => s + e.grade, 0) / graded.length)
    : null;

  return (
    <DashboardLayout title="My Grades">
      <div className="page-header">
        <h1 className="page-title">My Grades</h1>
        <p className="page-subtitle">Academic performance across all enrolled courses</p>
      </div>

      {graded.length > 0 && (
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon stat-icon-blue">📊</div>
            <div><div className="stat-value">{avg}</div><div className="stat-label">Average Grade</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-green">🏆</div>
            <div><div className="stat-value">{getLetterGrade(avg)}</div><div className="stat-label">Overall Letter</div></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-purple">📚</div>
            <div><div className="stat-value">{graded.length}/{enrollments.length}</div><div className="stat-label">Graded Courses</div></div>
          </div>
        </div>
      )}

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && enrollments.length === 0 && (
        <EmptyState icon="📊" title="No grades yet" desc="Enroll in courses to start receiving grades." />
      )}

      {!loading && !error && enrollments.length > 0 && (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Enrolled</th>
                  <th>Numeric</th>
                  <th>Letter</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map(e => {
                  const letter = e.letterGrade || getLetterGrade(e.grade);
                  return (
                    <tr key={e.id}>
                      <td style={{ fontWeight: 600 }}>{e.courseTitle}</td>
                      <td style={{ color: '#64748b' }}>{e.instructorName}</td>
                      <td style={{ color: '#64748b' }}>{formatDate(e.enrollmentDate)}</td>
                      <td>
                        {e.grade !== null && e.grade !== undefined
                          ? <span style={{ fontWeight: 700 }}>{e.grade}/100</span>
                          : <span style={{ color: '#94a3b8' }}>—</span>}
                      </td>
                      <td>
                        <span className={`font-semibold ${getGradeClass(letter)}`}>{letter}</span>
                      </td>
                      <td>
                        {e.isCompleted
                          ? <span className="badge badge-green">Completed</span>
                          : <span className="badge badge-blue">In Progress</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
