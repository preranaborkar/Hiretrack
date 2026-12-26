import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import DashboardPlaceholder from './components/DashboardPlaceholder';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public pages */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected Dashboard pages */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route
              path="applications"
              element={
                <DashboardPlaceholder
                  title="My Applications"
                  description="Manage, search, filter, sort, and track all your personal job applications."
                  requiredApis={[
                    { endpoint: 'GET /api/applications', note: 'List logged-in user applications' },
                    { endpoint: 'DELETE /api/applications/:id', note: 'Delete an application' },
                  ]}
                />
              }
            />
            <Route
              path="applications/add"
              element={
                <DashboardPlaceholder
                  title="Add Application"
                  description="Form to save a new job application with company, role, status, recruiter details, and notes."
                  requiredApis={[
                    { endpoint: 'POST /api/applications', note: 'Create a new job application' },
                  ]}
                />
              }
            />
            <Route
              path="applications/:id"
              element={
                <DashboardPlaceholder
                  title="Application Details"
                  description="Full application overview and status journey timeline."
                  requiredApis={[
                    { endpoint: 'GET /api/applications/:id', note: 'Fetch single application details' },
                  ]}
                />
              }
            />
            <Route
              path="applications/edit/:id"
              element={
                <DashboardPlaceholder
                  title="Edit Application"
                  description="Update application fields and hiring status."
                  requiredApis={[
                    { endpoint: 'GET /api/applications/:id', note: 'Prepopulate existing data' },
                    { endpoint: 'PUT /api/applications/:id', note: 'Save updated application' },
                  ]}
                />
              }
            />
            <Route
              path="calendar"
              element={
                <DashboardPlaceholder
                  title="Calendar"
                  description="Monthly view for scheduled interviews and reminders."
                  requiredApis={[
                    { endpoint: 'GET / POST / PUT / DELETE /api/interviews', note: 'Manage interview schedules and reminders' },
                  ]}
                />
              }
            />
            <Route
              path="analytics"
              element={
                <DashboardPlaceholder
                  title="Analytics"
                  description="Real charts and conversion insights calculated from your saved applications."
                  requiredApis={[
                    { endpoint: 'GET /api/applications', note: 'Aggregate real application data' },
                  ]}
                />
              }
            />
            <Route
              path="resume-analyzer"
              element={
                <DashboardPlaceholder
                  title="Resume Analyzer"
                  description="Upload a resume (PDF/DOCX) and compare it against a job description."
                  requiredApis={[
                    { endpoint: 'POST /api/ai/analyze-resume', note: 'Analyze resume match via backend AI route' },
                  ]}
                />
              }
            />
            <Route
              path="saved-jobs"
              element={
                <DashboardPlaceholder
                  title="Saved Jobs"
                  description="Browse and bookmark job opportunities to apply for later."
                  requiredApis={[
                    { endpoint: 'GET /api/jobs', note: 'Already available for recruiter-posted jobs' },
                    { endpoint: 'GET / POST / DELETE /api/saved-jobs', note: 'Save or remove bookmarked jobs' },
                  ]}
                />
              }
            />
            <Route
              path="profile"
              element={
                <DashboardPlaceholder
                  title="Profile"
                  description="View and update your profile details, bio, skills, and avatar."
                  requiredApis={[
                    { endpoint: 'GET /api/auth/me', note: 'Already available to load current user' },
                    { endpoint: 'PUT /api/users/profile', note: 'Update profile fields & avatar' },
                  ]}
                />
              }
            />
            <Route
              path="settings"
              element={
                <DashboardPlaceholder
                  title="Settings"
                  description="Manage account settings, password changes, and notification preferences."
                  requiredApis={[
                    { endpoint: 'PUT /api/auth/password', note: 'Change account password' },
                    { endpoint: 'PUT /api/users/preferences', note: 'Save notification settings' },
                  ]}
                />
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
