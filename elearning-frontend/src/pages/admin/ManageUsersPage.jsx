import { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { adminService } from '../../services/adminService';
import { getRoleBadgeClass } from '../../utils/helpers';

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  useEffect(() => {
    adminService.getUsers()
      .then(res => { setUsers(res.data); setFiltered(res.data); })
      .catch(() => setError('Failed to load users.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let list = users;
    if (roleFilter !== 'All') list = list.filter(u => u.role === roleFilter);
    if (search) list = list.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(list);
  }, [search, roleFilter, users]);

  const handleDelete = async (userId) => {
    setDeleting(userId);
    try {
      await adminService.deleteUser(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
      setConfirmDelete(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user.');
    } finally {
      setDeleting(null);
    }
  };

  const counts = {
    All: users.length,
    Student: users.filter(u => u.role === 'Student').length,
    Instructor: users.filter(u => u.role === 'Instructor').length,
    Admin: users.filter(u => u.role === 'Admin').length,
  };

  return (
    <DashboardLayout title="Manage Users">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Manage Users</h1>
          <p className="page-subtitle">{users.length} registered users</p>
        </div>
      </div>

      {/* Filters */}
      <div className="search-wrap" style={{ marginBottom: 20 }}>
        <div className="search-input-wrap">
          <span>🔍</span>
          <input placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['All', 'Student', 'Instructor', 'Admin'].map(r => (
            <button key={r} onClick={() => setRoleFilter(r)}
              className={`btn btn-sm ${roleFilter === r ? 'btn-primary' : 'btn-ghost'}`}>
              {r} ({counts[r]})
            </button>
          ))}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading && <Spinner />}

      {!loading && filtered.length === 0 && (
        <EmptyState icon="👥" title="No users found" />
      )}

      {!loading && filtered.length > 0 && (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td style={{ color: '#94a3b8' }}>#{u.id}</td>
                    <td style={{ fontWeight: 600 }}>👤 {u.name}</td>
                    <td style={{ color: '#64748b' }}>{u.email}</td>
                    <td><span className={`badge ${getRoleBadgeClass(u.role)}`}>{u.role}</span></td>
                    <td>
                      {confirmDelete === u.id ? (
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <span style={{ fontSize: 12, color: '#dc2626' }}>Confirm?</span>
                          <button className="btn btn-danger btn-sm" disabled={deleting === u.id}
                            onClick={() => handleDelete(u.id)}>
                            {deleting === u.id ? '…' : 'Yes, Delete'}
                          </button>
                          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(null)}>Cancel</button>
                        </div>
                      ) : (
                        <button className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(u.id)}>
                          🗑 Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
