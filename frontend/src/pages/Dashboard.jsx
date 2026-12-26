import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  Calendar,
  FileSearch,
  Info,
  PlusCircle,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Honest empty baseline until the backend /api/applications endpoints exist
const STATUS_PROGRESS = [
  { label: 'Applied', count: 0, isDanger: false },
  { label: 'Online Assessment', count: 0, isDanger: false },
  { label: 'Interview', count: 0, isDanger: false },
  { label: 'Offer', count: 0, isDanger: false },
  { label: 'Rejected', count: 0, isDanger: true },
];

const QUICK_ACTIONS = [
  { label: 'Add New Application', to: '/dashboard/applications/add', icon: PlusCircle },
  { label: 'Analyze Resume', to: '/dashboard/resume-analyzer', icon: FileSearch },
  { label: 'View Analytics', to: '/dashboard/analytics', icon: BarChart3 },
  { label: 'View All Applications', to: '/dashboard/applications', icon: Briefcase },
];

function Dashboard() {
  const { user } = useAuth();

  const recentApplications = [];
  const upcomingInterviews = [];

  const totalApplications = 0;
  const stats = [
    {
      label: 'Total Applications',
      value: 0,
      desc: 'No applications tracked yet',
      icon: Briefcase,
      isDanger: false,
    },
    {
      label: 'Interviews',
      value: 0,
      desc: 'Active interview stages',
      icon: Activity,
      isDanger: false,
    },
    {
      label: 'Offers Received',
      value: 0,
      desc: 'Offers received so far',
      icon: Trophy,
      isDanger: false,
    },
    {
      label: 'Rejected Applications',
      value: 0,
      desc: 'Closed applications',
      icon: XCircle,
      isDanger: true,
    },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <section className="dash-welcome">
        <div>
          <h1 className="dash-welcome-title">
            Welcome back, {user?.username || 'User'}!
          </h1>
          <p className="dash-welcome-subtitle">
            Here&apos;s an overview of your job search progress.
          </p>
        </div>

        <Link to="/dashboard/applications/add" className="btn btn-primary btn-lg">
          <PlusCircle size={18} />
          Add Application
        </Link>
      </section>

      {/* Honest backend status notice */}
      <div className="alert alert-info dash-notice" role="status">
        <Info size={18} />
        <span>
          <strong>Backend integration note:</strong> Your existing backend has{' '}
          <code>/api/auth/*</code> and recruiter job-board <code>/api/jobs</code> APIs.
          Personal application tracking endpoints (<code>GET /api/applications</code>) are not implemented yet, so live counts start at <strong>0</strong> until we add them.
        </span>
      </div>

      {/* Statistics Cards */}
      <section className="dash-stats-grid" aria-label="Application statistics">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article className="dash-stat-card" key={stat.label}>
              <div className="dash-stat-top">
                <span className="dash-stat-label">{stat.label}</span>
                <span
                  className={`dash-stat-icon ${stat.isDanger ? 'is-danger' : ''}`}
                >
                  <Icon size={18} />
                </span>
              </div>
              <div className="dash-stat-value">{stat.value}</div>
              <div className="dash-stat-desc">{stat.desc}</div>
            </article>
          );
        })}
      </section>

      {/* Progress Overview + Quick Actions */}
      <section className="dash-grid-2">
        <div className="card">
          <div className="dash-panel-header">
            <div>
              <h2 className="dash-panel-title">Application Progress Overview</h2>
              <p className="dash-panel-subtitle">
                Distribution across all hiring stages
              </p>
            </div>
          </div>

          <div className="progress-list">
            {STATUS_PROGRESS.map((stage) => {
              const pct =
                totalApplications > 0
                  ? Math.round((stage.count / totalApplications) * 100)
                  : 0;
              return (
                <div key={stage.label}>
                  <div className="progress-row-head">
                    <span className="progress-label">{stage.label}</span>
                    <span className="progress-count">
                      {stage.count} ({pct}%)
                    </span>
                  </div>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-label={stage.label}
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`progress-fill ${stage.isDanger ? 'is-danger' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <div className="dash-panel-header">
            <div>
              <h2 className="dash-panel-title">Quick Actions</h2>
              <p className="dash-panel-subtitle">Jump straight to key tasks</p>
            </div>
          </div>

          <div className="quick-actions-list">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  to={action.to}
                  className="quick-action-btn"
                >
                  <span className="quick-action-left">
                    <Icon size={18} />
                    <span>{action.label}</span>
                  </span>
                  <ArrowRight size={16} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Applications + Upcoming Interviews */}
      <section className="dash-grid-main">
        <div className="card">
          <div className="dash-panel-header">
            <div>
              <h2 className="dash-panel-title">Recent Applications</h2>
              <p className="dash-panel-subtitle">Latest 5 job applications</p>
            </div>
            <Link to="/dashboard/applications" className="btn btn-outline">
              View All
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Briefcase size={22} />
              </div>
              <h3 className="empty-state-title">No applications yet</h3>
              <p className="empty-state-desc">
                Once the applications API is connected, your latest 5 applications will appear in this table.
              </p>
              <Link to="/dashboard/applications/add" className="btn btn-primary">
                <PlusCircle size={16} />
                Add Application
              </Link>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Company Name</th>
                    <th>Job Position</th>
                    <th>Applied Date</th>
                    <th>Application Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>{/* Populated from GET /api/applications */}</tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="dash-panel-header">
            <div>
              <h2 className="dash-panel-title">Upcoming Interviews</h2>
              <p className="dash-panel-subtitle">Scheduled interview sessions</p>
            </div>
            <Link to="/dashboard/calendar" className="btn btn-outline">
              Calendar
            </Link>
          </div>

          {upcomingInterviews.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Calendar size={22} />
              </div>
              <h3 className="empty-state-title">No interviews scheduled</h3>
              <p className="empty-state-desc">
                Your upcoming interviews and reminders will show up here.
              </p>
              <Link to="/dashboard/calendar" className="btn btn-outline">
                Open Calendar
              </Link>
            </div>
          ) : (
            <div>{/* Populated from GET /api/interviews */}</div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
