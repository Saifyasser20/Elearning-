import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { courseService } from '../../services/courseService';
import { courseBannerColor } from '../../utils/helpers';

export default function InstructorCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    courseService.getInstructorCourses()
      .then(res => setCourses(res.data))
      .catch(() => setError('Failed to load courses.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="My Courses">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">My Courses</h1>
          <p className="page-subtitle">{courses.length} course{courses.length !== 1 ? 's' : ''} created</p>
        </div>
        <Link to="/instructor/create" className="btn btn-primary">➕ Create New Course</Link>
      </div>

      {loading && <Spinner />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && courses.length === 0 && (
        <EmptyState icon="📘" title="No courses yet"
          desc="Create your first course and start teaching."
          action={<Link to="/instructor/create" className="btn btn-primary">Create Course</Link>} />
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Description</th>
                <th>Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 600 }}>{c.title}</td>
                  <td style={{ color: '#64748b', maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.description || '—'}
                  </td>
                  <td><span className="badge badge-blue">👥 {c.enrollmentCount}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/instructor/courses/${c.id}/students`} className="btn btn-ghost btn-sm">Students</Link>
                      <Link to={`/instructor/courses/${c.id}/grades`} className="btn btn-primary btn-sm">Grades</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
