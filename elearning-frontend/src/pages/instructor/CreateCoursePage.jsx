import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { courseService } from '../../services/courseService';

export default function CreateCoursePage() {
  const [form, setForm] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const res = await courseService.create(form);
      setSuccess('Course created successfully! Redirecting…');
      setTimeout(() => navigate(`/courses/${res.data.id}`), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Create Course">
      <div className="page-header">
        <h1 className="page-title">Create New Course</h1>
        <p className="page-subtitle">Fill in the details below to publish a new course.</p>
      </div>

      <div style={{ maxWidth: 640 }}>
        <div className="card">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label className="form-label">Course Title *</label>
              <input name="title" className="form-input" placeholder="e.g. Introduction to React"
                value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea name="description" className="form-textarea"
                placeholder="What will students learn? Topics covered, prerequisites…"
                value={form.description} onChange={handleChange} required rows={5} />
            </div>

            <div style={{ display: 'flex', gap: 12, paddingTop: 8 }}>
              <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                {loading ? <><span className="spinner spinner-sm" /> Creating…</> : '🚀 Publish Course'}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
