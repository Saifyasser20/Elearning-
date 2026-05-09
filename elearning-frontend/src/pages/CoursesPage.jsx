import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../services/api';

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getCourses()
      .then((res) => setCourses(res.data))
      .catch(() => setError('Failed to load courses. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={styles.status}>Loading courses...</p>;
  if (error) return <p style={styles.error}>{error}</p>;

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>All Courses</h2>
        <Link to="/courses/new" style={styles.createBtn}>+ Create Course</Link>
      </div>

      {courses.length === 0 ? (
        <p style={styles.status}>No courses found. Be the first to create one!</p>
      ) : (
        <ul style={styles.list}>
          {courses.map((course) => (
            <li key={course.id} style={styles.card}>
              <Link to={`/courses/${course.id}`} style={styles.courseTitle}>
                {course.title}
              </Link>
              <p style={styles.desc}>{course.description}</p>
              <Link to={`/courses/${course.id}`} style={styles.detailsLink}>
                View Details →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { fontSize: '24px', color: '#1a252f' },
  createBtn: { padding: '8px 16px', background: '#27ae60', color: '#fff', textDecoration: 'none', borderRadius: '5px', fontSize: '14px' },
  list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' },
  card: { padding: '20px', border: '1px solid #dde', borderRadius: '8px', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' },
  courseTitle: { fontSize: '18px', fontWeight: '600', color: '#1a252f', textDecoration: 'none' },
  desc: { margin: '8px 0 12px', color: '#666', fontSize: '14px', lineHeight: '1.5' },
  detailsLink: { fontSize: '13px', color: '#2980b9', textDecoration: 'none' },
  status: { color: '#666', marginTop: '20px' },
  error: { color: '#c0392b', marginTop: '20px' },
};

export default CoursesPage;
