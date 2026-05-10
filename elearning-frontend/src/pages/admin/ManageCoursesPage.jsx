import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { courseService } from '../../services/courseService';

export default function ManageCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    courseService.getAll()
      .then(res => { setCourses(res.data); setFiltered(res.data); })
      .catch(() => setError('Failed to load courses.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(courses.filter(c =>
      c.title.toLowerCase().includes(q) ||
      (c.instructorName || '').toLowerCase().includes(q)
    ));
  }, [search, courses]);

  const totalEnrollments = courses.reduce((s, c) => s + (c.enrollmentCount || 0), 0);

  return (
    <DashboardLayout title="Manage Courses">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Manage Courses</h1>
          <p className="page-subtitle">{courses.length} courses · {totalEnrollments} total enrollments</p>
        </div>
      </div>

      <div className="search-wrap">
        <div className="search-input-wrap">
          <span>🔍</span>
          <input placeholder="Search by title or instructor…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {search && <button className="btn btn-ghost btn-sm" onClick={() => setSearch('')}>✕ Clear</button>}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <Spinner />}

      {!loading && filtered.length === 0 && (
        <EmptyState icon="📚" title="No courses found" />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>ID</th><th>Title</th><th>Instructor</th><th>Enrollments</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>
                    <td style={{ color: '#94a3b8' }}>#{c.id}</td>
                    <td style={{ fontWeight: 600 }}>📘 {c.title}</td>
                    <td style={{ color: '#64748b' }}>👨‍🏫 {c.instructorName}</td>
                    <td><span className="badge badge-blue">👥 {c.enrollmentCount}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/courses/${c.id}`} className="btn btn-ghost btn-sm">View</Link>
                        <Link to={`/instructor/courses/${c.id}/students`} className="btn btn-primary btn-sm">Students</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
