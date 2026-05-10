import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { getInitials } from '../../utils/helpers';

const NAV = {
  Student: [
    { to: '/courses', icon: '🎓', label: 'Browse Courses' },
    { to: '/my-courses', icon: '📚', label: 'My Courses' },
    { to: '/grades', icon: '📊', label: 'My Grades' },
  ],
  Instructor: [
    { to: '/instructor', icon: '📈', label: 'Dashboard' },
    { to: '/instructor/courses', icon: '📘', label: 'My Courses' },
    { to: '/instructor/create', icon: '➕', label: 'Create Course' },
  ],
  Admin: [
    { to: '/admin', icon: '🏠', label: 'Dashboard' },
    { to: '/admin/users', icon: '👥', label: 'Manage Users' },
    { to: '/admin/courses', icon: '📚', label: 'Manage Courses' },
    { to: '/admin/create-instructor', icon: '👨‍🏫', label: 'Create Instructor' },
    { to: '/admin/analytics', icon: '📊', label: 'Analytics' },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await authService.logout(); } catch {}
    logout();
    navigate('/login');
  };

  const links = NAV[user?.role] || [];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">🎓</span>
        <span className="sidebar-logo-text">EduLearn</span>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section">Navigation</div>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/instructor' || l.to === '/admin'}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            <span className="sidebar-link-icon">{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div className="topbar-avatar" style={{ width: 34, height: 34, fontSize: 12 }}>
            {getInitials(user?.name)}
          </div>
          <div>
            <div style={{ color: 'white', fontSize: 13, fontWeight: 600 }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{user?.role}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-ghost btn-sm btn-full"
          style={{ color: '#94a3b8', borderColor: '#334155', justifyContent: 'flex-start' }}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
