import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  FileSearch,
  FolderKanban,
  Search,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import '../styles/home.css';

const FEATURES = [
  {
    icon: Briefcase,
    title: 'Application Tracking',
    description: 'Manage all job applications in one place.',
  },
  {
    icon: Activity,
    title: 'Status Monitoring',
    description:
      'Track Applied, Online Assessment, Interview, Offer and Rejected statuses.',
  },
  {
    icon: Search,
    title: 'Smart Search & Filters',
    description: 'Find applications based on company, position and status.',
  },
  {
    icon: FileSearch,
    title: 'Resume Match Analysis',
    description:
      'Analyze how well your resume matches a job description using AI.',
  },
  {
    icon: FolderKanban,
    title: 'Application Management',
    description: 'Add, edit and delete job applications.',
  },
  {
    icon: BarChart3,
    title: 'Progress Dashboard',
    description: 'Monitor your job search statistics.',
  },
];

const STEPS = [
  {
    number: '1',
    title: 'Create Your Account',
    description:
      'Sign up in seconds with your email and choose your role to get started.',
  },
  {
    number: '2',
    title: 'Add Your Job Applications',
    description:
      'Save roles, companies, and application statuses neatly in one organized space.',
  },
  {
    number: '3',
    title: 'Track Your Progress and Get Hired',
    description:
      'Follow every stage from application to offer with full visibility over your search.',
  },
];

const SAMPLE_APPLICATIONS = [
  { role: 'Frontend Developer', company: 'Northstar Labs', status: 'Interview', pill: 'status-interview' },
  { role: 'Junior Backend Engineer', company: 'Acme Tech', status: 'Applied', pill: 'status-applied' },
  { role: 'Full Stack Developer', company: 'Greenleaf Cloud', status: 'Offer', pill: 'status-offer' },
  { role: 'React Engineer', company: 'Beacon Systems', status: 'Rejected', pill: 'status-rejected' },
];

const SAMPLE_STATS = [
  { label: 'Total Applications', value: '24', icon: Briefcase, isRejected: false },
  { label: 'Interviews', value: '6', icon: Activity, isRejected: false },
  { label: 'Offers', value: '2', icon: Trophy, isRejected: false },
  { label: 'Rejected Applications', value: '5', icon: XCircle, isRejected: true },
];

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>Smart Job Application Tracker</span>
            </div>
            <h1 className="hero-title">
              Your Job Search, Organized and Under Control.
            </h1>
            <p className="hero-subtitle">
              Track every application, stay ahead of interviews, monitor your progress and turn your job search into a successful career journey.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Start Tracking
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Login
              </Link>
            </div>
            <div className="hero-note">
              <span>
                <CheckCircle2 size={15} />
                Free to get started
              </span>
              <span>
                <CheckCircle2 size={15} />
                Clean status tracking
              </span>
              <span>
                <CheckCircle2 size={15} />
                Secure authentication
              </span>
            </div>
          </div>

          <div className="preview-card" aria-label="Sample dashboard preview">
            <div className="preview-header">
              <span className="preview-title">Application Overview</span>
              <span className="preview-tag">Sample Preview</span>
            </div>

            <div className="preview-stats">
              <div className="preview-stat">
                <div className="preview-stat-value">24</div>
                <div className="preview-stat-label">Total</div>
              </div>
              <div className="preview-stat">
                <div className="preview-stat-value">6</div>
                <div className="preview-stat-label">Interviews</div>
              </div>
              <div className="preview-stat">
                <div className="preview-stat-value">2</div>
                <div className="preview-stat-label">Offers</div>
              </div>
            </div>

            <div className="preview-list">
              {SAMPLE_APPLICATIONS.map((item) => (
                <div className="preview-row" key={`${item.role}-${item.company}`}>
                  <div>
                    <div className="preview-job-role">{item.role}</div>
                    <div className="preview-job-company">{item.company}</div>
                  </div>
                  <span className={`status-pill ${item.pill}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">Features</p>
            <h2 className="section-title">Everything You Need to Stay Organized</h2>
            <p className="section-subtitle">
              Built for focused job seekers who want a clear view of every opportunity without messy spreadsheets.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">How It Works</p>
            <h2 className="section-title">Three Simple Steps to Career Clarity</h2>
            <p className="section-subtitle">
              Get your job search structured in minutes and stay consistent every week.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics / About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-kicker">About JobTrackr</p>
            <h2 className="section-title">See Your Progress at a Glance</h2>
            <p className="section-subtitle">
              JobTrackr turns scattered job applications into clear, measurable progress so you always know where you stand.
            </p>
          </div>

          <div className="stats-grid">
            {SAMPLE_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div className="stat-card" key={stat.label}>
                  <Icon
                    size={26}
                    className={`stat-card-icon ${stat.isRejected ? 'stat-icon-rejected' : ''}`}
                  />
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              );
            })}
          </div>
          <p className="stats-disclaimer">
            * Illustrative sample data shown for preview purposes only.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="cta-box">
            <h2 className="cta-title">Take Control of Your Job Search Today.</h2>
            <p className="cta-subtitle">
              Create your free account and start organizing your applications, interviews, and offers in one place.
            </p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started for Free
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

