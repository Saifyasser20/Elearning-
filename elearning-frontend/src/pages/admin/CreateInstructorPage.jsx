import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { adminService } from '../../services/adminService';

export default function CreateInstructorPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Instructor' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const res = await adminService.createUser(form);
      setSuccess(`✅ Instructor "${res.data.name}" created successfully!`);
      setForm({ name: '', email: '', password: '', role: 'Instructor' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create instructor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Create Instructor">
      <div className="page-header">
        <h1 className="page-title">Create Instructor Account</h1>
        <p className="page-subtitle">Only admins can create instructor accounts.</p>
      </div>

      <div style={{ maxWidth: 560 }}>
        <div className="card">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="form-stack">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input name="name" className="form-input" placeholder="e.g. Dr. Jane Smith"
                value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input name="email" type="email" className="form-input" placeholder="instructor@university.edu"
                value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Temporary Password *</label>
              <input name="password" type="password" className="form-input" placeholder="Min. 6 characters"
                value={form.password} onChange={handleChange} required minLength={6} />
              <span className="form-hint">The instructor will use this password to log in.</span>
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select name="role" className="form-select" value={form.role} onChange={handleChange}>
                <option value="Instructor">Instructor</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? <><span className="spinner spinner-sm" /> Creating…</> : '👨‍🏫 Create Account'}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
