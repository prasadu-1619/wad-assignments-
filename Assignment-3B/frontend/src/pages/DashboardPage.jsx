import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers, deleteUser } from '../api/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import {
  Users, UserCheck, UserX, TrendingUp,
  Search, Edit2, Trash2, RefreshCw, Plus
} from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, delay = 0 }) {
  return (
    <div className="stat-card fade-in-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center justify-between mb-3">
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </p>
        <div style={{
          background: `${color}20`,
          border: `1px solid ${color}40`,
          borderRadius: '0.5rem',
          padding: '0.4rem',
          display: 'flex',
        }}>
          <Icon size={16} color={color} />
        </div>
      </div>
      <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch]   = useState('');
  const [deleting, setDeleting] = useState(null);
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getAllUsers();
      setUsers(data.users || []);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      toast.success(`${name} deleted successfully`);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to delete user';
      toast.error(msg);
    } finally {
      setDeleting(null);
    }
  };

  const adminCount = users.filter(u => u.role === 'admin').length;

  const initials = (name) =>
    name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?';

  return (
    <div className="flex flex-col gap-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users}      label="Total Users"  value={users.length}               color="#6366f1" delay={0}   />
        <StatCard icon={UserCheck}  label="Admins"       value={adminCount}                  color="#8b5cf6" delay={50}  />
        <StatCard icon={UserX}      label="Regular Users" value={users.length - adminCount}  color="#06b6d4" delay={100} />
        <StatCard icon={TrendingUp} label="Active Session" value="1"                         color="#10b981" delay={150} />
      </div>

      {/* Users table card */}
      <div className="glass-card fade-in-up" style={{ animationDelay: '200ms' }}>
        {/* Table header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>All Users</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{filtered.length} of {users.length} users</p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={15} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="search-users"
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search users…"
                className="search-bar"
                style={{ paddingLeft: '2.25rem', width: '100%', minWidth: '180px' }}
              />
            </div>
            <button
              id="refresh-users"
              onClick={fetchUsers}
              className="p-2 rounded-lg"
              title="Refresh"
              style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8', cursor: 'pointer', transition: 'all 0.2s' }}
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              id="add-user-btn"
              onClick={() => navigate('/register')}
              className="btn-primary flex items-center gap-2"
              style={{ padding: '0.5rem 0.875rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            >
              <Plus size={14} />
              Add User
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div style={{ textAlign: 'center' }}>
              <div className="spinner" style={{ margin: '0 auto 1rem' }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Loading users…</p>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <Users size={40} style={{ color: 'var(--border)' }} />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {search ? 'No users match your search' : 'No users found'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u._id} className="slide-in-left" style={{ animationDelay: `${i * 30}ms` }}>
                      <td style={{ color: 'var(--text-muted)', width: '40px' }}>{i + 1}</td>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar">{initials(u.name)}</div>
                          <span style={{ fontWeight: 600 }}>{u.name}</span>
                          {u._id === currentUser?._id && (
                            <span style={{ fontSize: '0.65rem', background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '99px', padding: '0.1rem 0.4rem' }}>You</span>
                          )}
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>
                        {new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button
                            id={`edit-${u._id}`}
                            onClick={() => navigate(`/users/edit/${u._id}`)}
                            className="btn-edit"
                          >
                            <Edit2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                            Edit
                          </button>
                          <button
                            id={`delete-${u._id}`}
                            onClick={() => handleDelete(u._id, u.name)}
                            className="btn-danger"
                            disabled={deleting === u._id}
                          >
                            {deleting === u._id ? (
                              <span style={{ width: '12px', height: '12px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                            ) : (
                              <>
                                <Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />
                                Delete
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden flex flex-col gap-3 p-4">
              {filtered.map((u, i) => (
                <div
                  key={u._id}
                  className="slide-in-left"
                  style={{
                    background: 'rgba(15,15,26,0.6)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    animationDelay: `${i * 40}ms`,
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="avatar" style={{ width: '2.5rem', height: '2.5rem', fontSize: '0.9rem' }}>{initials(u.name)}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</p>
                          {u._id === currentUser?._id && (
                            <span style={{ fontSize: '0.65rem', background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '99px', padding: '0.1rem 0.4rem' }}>You</span>
                          )}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.email}</p>
                      </div>
                    </div>
                    <span className={`badge ${u.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>{u.role}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <button onClick={() => navigate(`/users/edit/${u._id}`)} className="btn-edit" style={{ flex: 1 }}>
                      <Edit2 size={13} style={{ display: 'inline', marginRight: '4px' }} /> Edit
                    </button>
                    <button onClick={() => handleDelete(u._id, u.name)} className="btn-danger" disabled={deleting === u._id} style={{ flex: 1 }}>
                      {deleting === u._id
                        ? <span style={{ width: '12px', height: '12px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                        : <><Trash2 size={13} style={{ display: 'inline', marginRight: '4px' }} />Delete</>
                      }
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
