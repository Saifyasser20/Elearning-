import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { getInitials } from '../../utils/helpers';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await authService.logout(); } catch {}
    logout();
    navigate('/login');
  };

  return (
    <nav style={S.nav}>
      <Link to="/" style={S.brand}>🎓 EduLearn</Link>
      <div style={S.right}>
        <Link to="/courses" style={S.link}>Courses</Link>
        {isAuthenticated ? (
          <>
            {user?.role === 'Student' && <Link to="/my-courses" style={S.link}>My Courses</Link>}
            {user?.role === 'Instructor' && <Link to="/instructor" style={S.link}>Dashboard</Link>}
            {user?.role === 'Admin' && <Link to="/admin" style={S.link}>Admin</Link>}
            <div style={S.userWrap}>
              <div style={S.avatar}>{getInitials(user?.name)}</div>
              <span style={{ fontSize: 13, color: '#334155', fontWeight: 500 }}>{user?.name}</span>
              <button onClick={handleLogout} style={S.logoutBtn}>Logout</button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={S.link}>Login</Link>
            <Link to="/register" style={{ ...S.link, ...S.registerBtn }}>Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const S = {
  nav: { background: 'white', borderBottom: '1px solid #e2e8f0', padding: '0 32px', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  brand: { fontSize: 18, fontWeight: 800, color: '#2563eb', letterSpacing: '-0.3px' },
  right: { display: 'flex', alignItems: 'center', gap: 20 },
  link: { fontSize: 13.5, color: '#64748b', fontWeight: 500 },
  registerBtn: { background: '#2563eb', color: 'white', padding: '7px 16px', borderRadius: 7, fontWeight: 600 },
  userWrap: { display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 30, height: 30, background: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 11, fontWeight: 700 },
  logoutBtn: { background: 'none', border: '1px solid #e2e8f0', color: '#64748b', padding: '5px 12px', borderRadius: 6, fontSize: 12.5, cursor: 'pointer' },
};
