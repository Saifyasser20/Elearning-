import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../services/api';

function Navbar() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout().catch(() => {}); // tell backend to clear the cookie
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>E-Learning</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/courses" style={styles.link}>Courses</Link>
        <Link to="/courses/new" style={styles.link}>Create Course</Link>
        {isLoggedIn ? (
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 28px',
    backgroundColor: '#1a252f',
    color: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
  },
  brand: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '20px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  links: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    color: '#cce',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s',
  },
  logoutBtn: {
    background: '#c0392b',
    color: '#fff',
    border: 'none',
    padding: '6px 14px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Navbar;
