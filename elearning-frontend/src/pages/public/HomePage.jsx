import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';

const features = [
  { icon: '🎓', name: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience.' },
  { icon: '📱', name: 'Learn Anywhere', desc: 'Access courses on any device, anytime, at your own pace.' },
  { icon: '📊', name: 'Track Progress', desc: 'Monitor your grades and completion across all enrolled courses.' },
  { icon: '🏆', name: 'Get Certified', desc: 'Earn certificates upon successful course completion.' },
  { icon: '💬', name: 'Role-Based Access', desc: 'Tailored experience for Students, Instructors, and Admins.' },
  { icon: '🔒', name: 'Secure Platform', desc: 'JWT-protected authentication with role-based authorization.' },
];

export default function HomePage() {
  return (
    <div style={{ background: '#f1f5f9', minHeight: '100vh' }}>
      <Navbar />
      <div className="hero">
        <h1 className="hero-title">Unlock Your Potential</h1>
        <p className="hero-sub">Join thousands of learners. Browse professional courses, track your progress, and grow your skills.</p>
        <div className="hero-actions">
          <Link to="/courses" className="btn btn-lg btn-white">Browse Courses</Link>
          <Link to="/register" className="btn btn-lg btn-outline-white">Start Learning Free</Link>
        </div>
      </div>

      <div className="features-section">
        <h2 className="features-title">Why Choose EduLearn?</h2>
        <div className="grid-3">
          {features.map((f) => (
            <div key={f.name} className="card feature-card">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-name">{f.name}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#1e293b', color: 'white', padding: '40px', textAlign: 'center' }}>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Ready to get started?</h3>
        <p style={{ color: '#94a3b8', marginBottom: 22, fontSize: 14 }}>Create your free account and start learning today.</p>
        <Link to="/register" className="btn btn-lg btn-white">Create Free Account</Link>
      </div>
    </div>
  );
}
