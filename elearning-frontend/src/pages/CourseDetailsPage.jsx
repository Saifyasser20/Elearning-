import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById, enroll } from '../services/api';

function CourseDetailsPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrollMsg, setEnrollMsg] = useState('');
  const [enrollError, setEnrollError] = useState('');
  const [enrolling, setEnrolling] = useState(false);

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  useEffect(() => {
    getCourseById(id)
      .then((res) => setCourse(res.data))
      .catch(() => setError('Failed to load course details.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEnroll = async () => {
    setEnrollMsg('');
    setEnrollError('');
    setEnrolling(true);
    try {
      await enroll({ CourseId: parseInt(id, 10) });
      setEnrollMsg('Successfully enrolled in the course!');
    } catch (err) {
      setEnrollError(
        err.response?.data?.message ||
          'Enrollment failed. Make sure you are logged in as a Student.'
      );
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <p style={styles.status}>Loading course...</p>;
  if (error) return <p style={styles.errorText}>{error}</p>;
  if (!course) return null;

  // Backend returns CourseDetailsDto: { id, title, students: string[] }
  const students = course.students ?? course.enrollments ?? [];

  return (
    <div style={styles.container}>
      <Link to="/courses" style={styles.back}>← Back to Courses</Link>

      <h2 style={styles.title}>{course.title}</h2>
      {course.description && <p style={styles.desc}>{course.description}</p>}

      {/* Enrolled students */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Enrolled Students</h3>
        {students.length === 0 ? (
          <p style={styles.status}>No students enrolled yet.</p>
        ) : (
          <ul style={styles.studentList}>
            {students.map((student, i) => (
              <li key={i} style={styles.studentItem}>
                {/* students is List<string> from the backend */}
                {typeof student === 'string' ? student : student.userName ?? student.name ?? `Student ${i + 1}`}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Enroll section */}
      <div style={styles.section}>
        {isLoggedIn ? (
          <>
            <button onClick={handleEnroll} style={styles.enrollBtn} disabled={enrolling}>
              {enrolling ? 'Enrolling...' : 'Enroll in This Course'}
            </button>
            {enrollMsg && <p style={styles.success}>{enrollMsg}</p>}
            {enrollError && <p style={styles.errorText}>{enrollError}</p>}
          </>
        ) : (
          <p style={styles.note}>
            <Link to="/login">Login</Link> to enroll in this course.
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '700px' },
  back: { display: 'inline-block', marginBottom: '20px', color: '#2980b9', textDecoration: 'none', fontSize: '14px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#1a252f', marginBottom: '12px' },
  desc: { fontSize: '15px', color: '#555', lineHeight: '1.7', marginBottom: '8px' },
  section: { marginTop: '28px' },
  sectionTitle: { fontSize: '18px', color: '#1a252f', marginBottom: '12px' },
  studentList: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' },
  studentItem: { padding: '10px 14px', background: '#f0f4f8', borderRadius: '5px', fontSize: '14px', color: '#333' },
  enrollBtn: { padding: '12px 24px', background: '#2980b9', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '15px' },
  success: { marginTop: '10px', color: '#27ae60', fontSize: '14px' },
  errorText: { marginTop: '10px', color: '#c0392b', fontSize: '14px' },
  note: { color: '#777', fontSize: '14px' },
  status: { color: '#888', fontSize: '14px' },
};

export default CourseDetailsPage;
