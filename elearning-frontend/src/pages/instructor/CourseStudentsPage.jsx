import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { enrollmentService } from '../../services/enrollmentService';
import { courseService } from '../../services/courseService';
import { formatDate, getLetterGrade, getGradeClass } from '../../utils/helpers';

export default function CourseStudentsPage() {
  const { id } = useParams();
  const [students, setStudents] = useState([]);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      enrollmentService.getCourseEnrollments(id),
      courseService.getById(id),
    ]).then(([enrRes, cRes]) => {
      setStudents(enrRes.data);
      setCourse(cRes.data);
    }).catch(() => setError('Failed to load students.'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <DashboardLayout title="Course Students">
      <div className="page-header-row">
        <div>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>
            <Link to="/instructor/courses">My Courses</Link> › Students
          </div>
          <h1 className="page-title">{course?.title || 'Course Students'}</h1>
          <p className="page-subtitle">{students.length} enrolled student{students.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to={`/instructor/courses/${id}/grades`} className="btn btn-primary">📊 Grade Students</Link>
      </div>

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && students.length === 0 && (
        <EmptyState icon="👥" title="No students yet" desc="No students have enrolled in this course yet." />
      )}

      {!loading && !error && students.length > 0 && (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Email</th>
                  <th>Enrolled</th>
                  <th>Grade</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => {
                  const letter = s.letterGrade || getLetterGrade(s.grade);
                  return (
                    <tr key={s.id}>
                      <td style={{ color: '#94a3b8' }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>👤 {s.studentName}</td>
                      <td style={{ color: '#64748b' }}>{s.studentEmail}</td>
                      <td style={{ color: '#64748b' }}>{formatDate(s.enrollmentDate)}</td>
                      <td>
                        {s.grade !== null && s.grade !== undefined
                          ? <span className={`font-semibold ${getGradeClass(letter)}`}>{s.grade}/100 ({letter})</span>
                          : <span style={{ color: '#94a3b8' }}>Not graded</span>}
                      </td>
                      <td>
                        {s.isCompleted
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
