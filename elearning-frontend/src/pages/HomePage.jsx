import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Welcome to E-Learning Platform</h1>
      <p style={styles.sub}>Browse courses, enroll, and start learning today.</p>
      <div style={styles.actions}>
        <Link to="/courses" style={styles.primaryBtn}>Browse Courses</Link>
        <Link to="/register" style={styles.secondaryBtn}>Get Started</Link>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    textAlign: 'center',
    marginTop: '80px',
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1a252f',
    marginBottom: '12px',
  },
  sub: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '32px',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
  },
  primaryBtn: {
    padding: '12px 24px',
    background: '#1a252f',
    color: '#fff',
    borderRadius: '5px',
    textDecoration: 'none',
    fontSize: '15px',
  },
  secondaryBtn: {
    padding: '12px 24px',
    background: '#fff',
    color: '#1a252f',
    borderRadius: '5px',
    textDecoration: 'none',
    fontSize: '15px',
    border: '2px solid #1a252f',
  },
};

export default HomePage;
