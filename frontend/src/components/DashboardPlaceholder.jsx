import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';

function DashboardPlaceholder({ title, description, requiredApis = [] }) {
  return (
    <div className="card placeholder-card">
      <div className="placeholder-icon">
        <Construction size={26} />
      </div>
      <h1 className="auth-title">{title}</h1>
      <p className="auth-subtitle" style={{ maxWidth: '500px', margin: '0 auto' }}>
        {description}
      </p>

      {requiredApis.length > 0 && (
        <div className="placeholder-endpoints">
          <h3>Backend API Needed Next</h3>
          <ul>
            {requiredApis.map((api) => (
              <li key={api.endpoint}>
                <code>{api.endpoint}</code> — {api.note}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link to="/dashboard" className="btn btn-outline">
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
    </div>
  );
}

export default DashboardPlaceholder;
