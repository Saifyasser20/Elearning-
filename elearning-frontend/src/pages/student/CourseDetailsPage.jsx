import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Spinner from '../../components/common/Spinner';
import { courseService } from '../../services/courseService';
import { enrollmentService } from '../../services/enrollmentService';
import { courseBannerColor } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

export default function CourseDetailsPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [enrollMsg, setEnrollMsg] = useState('');
  const [enrollError, setEnrollError] = useState('');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    courseService.getById(id)
      .then(res => setCourse(res.data))
      .catch(() => setError('Course not found or backend is unavailable.'))
      .finally(() => setLoading(false));

    // Check if student is already enrolled
    if (isAuthenticated && user?.role === 'Student') {
      enrollmentService.getMyEnrollments()
        .then(res => setEnrolled(res.data.some(e => e.courseId === parseInt(id))))
        .catch(() => {});
    }
  }, [id, isAuthenticated, user]);

  const handleEnroll = async () => {
    setEnrolling(true);
    setEnrollError('');
    try {
      await enrollmentService.enroll(parseInt(id));
      setEnrolled(true);
      setEnrollMsg('🎉 You are now enrolled!');
    } catch (err) {
      setEnrollError(err.response?.data?.message || 'Enrollment failed.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <><Navbar /><Spinner /></>;
  if (error) return <><Navbar /><div style={{ padding: 32 }}><div className="alert alert-error">{error}</div></div></>;

  const { emoji, color } = courseBannerColor(course.id);
  const isStudent = user?.role === 'Student';
  const isInstructorOrAdmin = user?.role === 'Instructor' || user?.role === 'Admin';

  return (
    <div style={{ background: '#f1f5f9', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 24px' }}>
        <Link to="/courses" className="btn btn-ghost btn-sm" style={{ marginBottom: 20, display: 'inline-flex' }}>
          ← Back to Courses
        </Link>

        {/* Header */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ height: 160, background: color, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, marginBottom: 20 }}>
            {emoji}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1e293b', marginBottom: 6 }}>{course.title}</h1>
              <p style={{ color: '#64748b', fontSize: 14 }}>👨‍🏫 {course.instructorName}</p>
            </div>
            <span className="badge badge-blue" style={{ fontSize: 13 }}>
              👥 {course.enrollmentCount} students enrolled
            </span>
          </div>
          {course.description && (
            <p style={{ marginTop: 14, color: '#475569', lineHeight: 1.7, fontSize: 14 }}>{course.description}</p>
          )}
        </div>

        {/* Enroll / Status */}
        {isAuthenticated && isStudent && (
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Enrollment</h3>
            {enrollMsg && <div className="alert alert-success">{enrollMsg}</div>}
            {enrollError && <div className="alert alert-error">{enrollError}</div>}
            {enrolled ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="badge badge-green" style={{ fontSize: 13 }}>✅ Already Enrolled</span>
                <button onClick={() => navigate('/my-courses')} className="btn btn-ghost btn-sm">
                  View My Courses →
                </button>
              </div>
            ) : (
              <button onClick={handleEnroll} disabled={enrolling} className="btn btn-primary btn-lg">
                {enrolling ? <><span className="spinner spinner-sm" /> Enrolling…</> : '🎓 Enroll in this Course'}
              </button>
            )}
          </div>
        )}

        {!isAuthenticated && (
          <div className="alert alert-info" style={{ marginBottom: 20 }}>
            <Link to="/login" style={{ fontWeight: 600 }}>Sign in</Link> to enroll in this course.
          </div>
        )}

        {/* Instructor/Admin: see student list */}
        {isInstructorOrAdmin && course.students?.length > 0 && (
          <div className="card">
            <h3 style={{ fontWeight: 600, marginBottom: 14 }}>Enrolled Students ({course.students.length})</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {course.students.map((s, i) => (
                <li key={i} style={{ padding: '10px 14px', background: '#f8fafc', borderRadius: 6, fontSize: 13.5 }}>
                  👤 {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
