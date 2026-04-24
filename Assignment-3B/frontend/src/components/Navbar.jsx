import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onMenuClick, title = 'Dashboard' }) {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header
      className="flex items-center justify-between px-6 py-4 border-b"
      style={{
        background: 'rgba(26, 26, 46, 0.95)',
        backdropFilter: 'blur(20px)',
        borderColor: 'var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}
    >
      {/* Left: burger + title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <Menu size={20} />
        </button>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {title}
          </h2>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋
          </p>
        </div>
      </div>

      {/* Right: bell + avatar */}
      <div className="flex items-center gap-3">
        <button
          className="p-2 rounded-lg relative"
          style={{ color: 'var(--text-muted)', background: 'rgba(99,102,241,0.08)', transition: 'color 0.2s' }}
        >
          <Bell size={18} />
          <span
            style={{
              position: 'absolute', top: '6px', right: '6px',
              width: '7px', height: '7px',
              background: '#6366f1',
              borderRadius: '50%',
            }}
          />
        </button>
        <div className="avatar" style={{ width: '2.25rem', height: '2.25rem', fontSize: '0.85rem' }}>
          {initials}
        </div>
      </div>
    </header>
  );
}
