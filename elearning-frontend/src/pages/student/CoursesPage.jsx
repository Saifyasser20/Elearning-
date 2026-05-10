import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { courseService } from '../../services/courseService';
import { courseBannerColor } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    courseService.getAll()
      .then(res => { setCourses(res.data); setFiltered(res.data); })
      .catch(() => setError('Failed to load courses. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(courses.filter(c =>
      c.title.toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q) ||
      (c.instructorName || '').toLowerCase().includes(q)
    ));
  }, [search, courses]);

  return (
    <div style={{ background: '#f1f5f9', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        <div className="page-header-row">
          <div>
            <h1 className="page-title">All Courses</h1>
            <p className="page-subtitle">{filtered.length} courses available</p>
          </div>
          {isAuthenticated && user?.role !== 'Student' && (
            <Link to="/instructor/create" className="btn btn-primary">➕ Create Course</Link>
          )}
        </div>

        <div className="search-wrap">
          <div className="search-input-wrap">
            <span>🔍</span>
            <input placeholder="Search courses, instructors…" value={search}
              onChange={e => setSearch(e.target.value)} />
          </div>
          {search && (
            <button className="btn btn-ghost btn-sm" onClick={() => setSearch('')}>✕ Clear</button>
          )}
        </div>

        {loading && <Spinner />}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (
          filtered.length === 0 ? (
            <EmptyState icon="🎓" title="No courses found"
              desc={search ? 'Try a different search term.' : 'No courses have been created yet.'} />
          ) : (
            <div className="course-grid">
              {filtered.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function CourseCard({ course }) {
  const { emoji, color } = courseBannerColor(course.id);
  return (
    <div className="course-card">
      <div className="course-card-banner" style={{ background: color }}>{emoji}</div>
      <div className="course-card-body">
        <div className="course-card-title">{course.title}</div>
        <p className="course-card-desc">{course.description || 'No description provided.'}</p>
        <div className="course-card-meta">
          <span>👨‍🏫 {course.instructorName}</span>
          <span>👥 {course.enrollmentCount} enrolled</span>
        </div>
      </div>
      <div className="course-card-footer">
        <Link to={`/courses/${course.id}`} className="btn btn-primary btn-sm btn-full">
          View Course →
        </Link>
      </div>
    </div>
  );
}
