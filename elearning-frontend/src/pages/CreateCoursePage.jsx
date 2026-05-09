import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourse } from '../services/api';

function CreateCoursePage() {
  const [form, setForm] = useState({ title: '', description: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await createCourse(form);
      setSuccess('Course created successfully! Redirecting...');
      setTimeout(() => navigate(`/courses/${res.data.id}`), 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to create course. Make sure you are logged in as Admin or Instructor.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create New Course</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Course Title</label>
        <input
          name="title"
          placeholder="e.g. Introduction to React"
          value={form.title}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Description</label>
        <textarea
          name="description"
          placeholder="Describe what students will learn..."
          value={form.description}
          onChange={handleChange}
          style={{ ...styles.input, height: '120px', resize: 'vertical' }}
          required
        />

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Creating...' : 'Create Course'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: '560px', margin: '0 auto', background: '#fff', padding: '32px', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' },
  title: { marginBottom: '24px', fontSize: '24px', color: '#1a252f' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#444' },
  input: { padding: '10px 12px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '5px', outline: 'none', fontFamily: 'inherit' },
  button: { marginTop: '8px', padding: '11px', background: '#27ae60', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '15px' },
  error: { color: '#c0392b', fontSize: '13px', margin: 0 },
  success: { color: '#27ae60', fontSize: '13px', margin: 0 },
};

export default CreateCoursePage;
