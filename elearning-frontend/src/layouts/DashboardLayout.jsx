import Sidebar from '../components/layout/Sidebar';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/helpers';

export default function DashboardLayout({ children, title }) {
  const { user } = useAuth();
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="topbar">
          <span className="topbar-title">{title || 'Dashboard'}</span>
          <div className="topbar-user">
            <div className="topbar-avatar">{getInitials(user?.name)}</div>
            <span>{user?.name}</span>
            <span className={`badge badge-${user?.role === 'Admin' ? 'purple' : user?.role === 'Instructor' ? 'blue' : 'green'}`}>
              {user?.role}
            </span>
          </div>
        </div>
        <div className="page-wrap">{children}</div>
      </div>
    </div>
  );
}
