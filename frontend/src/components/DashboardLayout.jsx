import { useEffect, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  ChevronDown,
  FileSearch,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/dashboard.css';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Applications', to: '/dashboard/applications', icon: Briefcase, end: true },
  { label: 'Add Application', to: '/dashboard/applications/add', icon: PlusCircle },
  { label: 'Calendar', to: '/dashboard/calendar', icon: Calendar },
  { label: 'Analytics', to: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Resume Analyzer', to: '/dashboard/resume-analyzer', icon: FileSearch },
  { label: 'Saved Jobs', to: '/dashboard/saved-jobs', icon: Bookmark },
  { label: 'Profile', to: '/dashboard/profile', icon: User },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
];

function getPageMeta(pathname) {
  if (pathname === '/dashboard') {
    return { title: 'Dashboard', crumb: 'Overview' };
  }
  if (pathname === '/dashboard/applications/add') {
    return { title: 'Add Application', crumb: 'Dashboard / Applications / Add' };
  }
  if (pathname.startsWith('/dashboard/applications/edit/')) {
    return { title: 'Edit Application', crumb: 'Dashboard / Applications / Edit' };
  }
  if (pathname.startsWith('/dashboard/applications/')) {
    return { title: 'Application Details', crumb: 'Dashboard / Applications / Details' };
  }
  if (pathname === '/dashboard/applications') {
    return { title: 'My Applications', crumb: 'Dashboard / My Applications' };
  }
  if (pathname === '/dashboard/calendar') {
    return { title: 'Calendar', crumb: 'Dashboard / Calendar' };
  }
  if (pathname === '/dashboard/analytics') {
    return { title: 'Analytics', crumb: 'Dashboard / Analytics' };
  }
  if (pathname === '/dashboard/resume-analyzer') {
    return { title: 'Resume Analyzer', crumb: 'Dashboard / Resume Analyzer' };
  }
  if (pathname === '/dashboard/saved-jobs') {
    return { title: 'Saved Jobs', crumb: 'Dashboard / Saved Jobs' };
  }
  if (pathname === '/dashboard/profile') {
    return { title: 'Profile', crumb: 'Dashboard / Profile' };
  }
  if (pathname === '/dashboard/settings') {
    return { title: 'Settings', crumb: 'Dashboard / Settings' };
  }
  return { title: 'Dashboard', crumb: 'JobTrackr' };
}

function getInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  const { title, crumb } = getPageMeta(location.pathname);
  const roleLabel = user?.role === 'recruiter' ? 'Recruiter' : 'Job Seeker';

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleOutsideClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/dashboard/applications?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/dashboard/applications');
    }
  }

  return (
    <div className={`dash-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {mobileOpen && (
        <div
          className="dash-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`dash-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Dashboard navigation"
      >
        <div className="dash-sidebar-header">
          <Link to="/dashboard" className="brand">
            <span className="brand-icon">
              <Briefcase size={20} strokeWidth={2.4} />
            </span>
            <span className="dash-brand-text">
              Job<span className="brand-accent">Trackr</span>
            </span>
          </Link>

          <button
            type="button"
            className="dash-collapse-btn"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>

          <button
            type="button"
            className="dash-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="dash-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `dash-nav-item ${isActive ? 'active' : ''}`
                }
                title={collapsed ? item.label : undefined}
              >
                <Icon size={19} />
                <span className="dash-nav-label">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="dash-sidebar-footer">
          <button
            type="button"
            className="dash-nav-item dash-logout-btn"
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={19} />
            <span className="dash-nav-label">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="dash-breadcrumb">
              <span className="dash-page-title">{title}</span>
              <span className="dash-page-crumb">{crumb}</span>
            </div>
          </div>

          <div className="dash-topbar-right">
            <form className="dash-search" onSubmit={handleSearchSubmit}>
              <Search size={16} />
              <input
                type="search"
                placeholder="Search applications..."
                aria-label="Search applications"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            {/* Notifications */}
            <div className="dash-menu-wrap" ref={notifRef}>
              <button
                type="button"
                className="dash-icon-btn"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={notifOpen}
              >
                <Bell size={18} />
              </button>

              {notifOpen && (
                <div className="dash-dropdown dash-notif-popover">
                  <div className="dash-dropdown-header">
                    <div className="dash-dropdown-name">Notifications</div>
                  </div>
                  <div className="dash-notif-empty">
                    No notifications yet. Interview reminders will appear here once configured.
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="dash-menu-wrap" ref={profileRef}>
              <button
                type="button"
                className="dash-profile-btn"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
              >
                <span className="dash-avatar">{getInitials(user?.username)}</span>
                <span className="dash-username">{user?.username || 'User'}</span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="dash-dropdown">
                  <div className="dash-dropdown-header">
                    <div className="dash-dropdown-name">{user?.username}</div>
                    <div className="dash-dropdown-role">{roleLabel}</div>
                  </div>
                  <Link to="/dashboard/profile" className="dash-dropdown-item">
                    <User size={16} />
                    <span>Profile</span>
                  </Link>
                  <Link to="/dashboard/settings" className="dash-dropdown-item">
                    <Settings size={16} />
                    <span>Settings</span>
                  </Link>
                  <button
                    type="button"
                    className="dash-dropdown-item danger"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
