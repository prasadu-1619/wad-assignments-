import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserById, updateUser } from '../api/api';
import toast from 'react-hot-toast';
import { User, Mail, Save, ArrowLeft, Loader } from 'lucide-react';

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm]       = useState({ name: '', email: '' });
  const [original, setOriginal] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getUserById(id);
        setForm({ name: data.user.name, email: data.user.email });
        setOriginal(data.user);
      } catch (err) {
        const msg = err.response?.data?.error || 'Failed to load user';
        toast.error(msg);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const hasChanges =
    form.name !== original?.name || form.email !== original?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error('Name and email are required');
      return;
    }
    if (!hasChanges) {
      toast('No changes detected', { icon: 'ℹ️' });
      return;
    }
    setSaving(true);
    try {
      await updateUser(id, form);
      toast.success('User updated successfully ✅');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to update user';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem' }} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Loading user…</p>
        </div>
      </div>
    );
  }

  const initials = original?.name
    ? original.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <div className="max-w-xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 mb-6"
        style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', transition: 'color 0.2s' }}
        onMouseOver={e => e.currentTarget.style.color = '#818cf8'}
        onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>

      <div className="glass-card fade-in-up p-8">
        {/* User avatar */}
        <div className="text-center mb-8">
          <div
            className="avatar pulse-glow"
            style={{
              width: '5rem', height: '5rem', fontSize: '1.5rem',
              margin: '0 auto 1rem',
            }}
          >
            {initials}
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Edit User
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Update details for <strong style={{ color: '#818cf8' }}>{original?.name}</strong>
          </p>
        </div>

        {/* Read-only info */}
        <div
          style={{
            background: 'rgba(99,102,241,0.06)',
            border: '1px solid rgba(99,102,241,0.15)',
            borderRadius: '0.625rem',
            padding: '0.875rem 1rem',
            marginBottom: '1.5rem',
            display: 'flex',
            gap: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>User ID</p>
            <p style={{ fontSize: '0.75rem', color: '#818cf8', fontFamily: 'monospace' }}>{id}</p>
          </div>
          <div>
            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>Role</p>
            <span className={`badge ${original?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>{original?.role}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Full Name
            </label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="edit-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                className="input-field"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                id="edit-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
                className="input-field"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              style={{
                flex: 1,
                padding: '0.875rem',
                borderRadius: '0.625rem',
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.875rem',
                transition: 'border-color 0.2s, color 0.2s',
              }}
            >
              Cancel
            </button>
            <button
              id="save-user-btn"
              type="submit"
              className="btn-primary flex items-center justify-center gap-2"
              disabled={saving || !hasChanges}
              style={{ flex: 2, padding: '0.875rem' }}
            >
              {saving ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
