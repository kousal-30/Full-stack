import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Calendar, Building2, FileText, Clock, Upload, 
  CheckCircle, AlertCircle, ChevronRight, User,
  MessageCircle, Briefcase
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const { careerFairs, companies, getUserApplications, isRegistered } = useData();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const userApplications = user ? getUserApplications(user.id) : [];
  const registeredFairs = careerFairs.filter(fair => user && isRegistered(fair.id, user.id));
  const upcomingFairs = careerFairs.filter(fair => fair.status === 'upcoming').slice(0, 3);

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      updateUser({ 
        resume: {
          name: file.name,
          url: URL.createObjectURL(file),
          uploadedAt: new Date().toISOString()
        }
      });
      setUploading(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }, 1500);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'badge-warning', text: 'Pending' },
      reviewed: { class: 'badge-info', text: 'Reviewed' },
      accepted: { class: 'badge-success', text: 'Accepted' },
      rejected: { class: 'badge-error', text: 'Rejected' }
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <img src={user?.avatar} alt={user?.name} className="welcome-avatar" />
          <div>
            <h1>Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p>Here's what's happening with your job search</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <Calendar size={24} />
            </div>
            <div className="stat-content">
              <h3>{registeredFairs.length}</h3>
              <p>Registered Fairs</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Building2 size={24} />
            </div>
            <div className="stat-content">
              <h3>{companies.length}</h3>
              <p>Companies</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <FileText size={24} />
            </div>
            <div className="stat-content">
              <h3>{userApplications.length}</h3>
              <p>Applications</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon success">
              <CheckCircle size={24} />
            </div>
            <div className="stat-content">
              <h3>{userApplications.filter(a => a.status === 'accepted').length}</h3>
              <p>Interview Calls</p>
            </div>
          </div>
        </div>

        {/* Resume Section */}
        <div className="dashboard-card resume-card">
          <div className="card-header">
            <h2><FileText size={20} /> Your Resume</h2>
          </div>
          <div className="resume-content">
            {user?.resume ? (
              <div className="resume-uploaded">
                <div className="resume-info">
                  <FileText size={32} />
                  <div>
                    <h4>{user.resume.name}</h4>
                    <p>Uploaded {new Date(user.resume.uploadedAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="resume-actions">
                  <a 
                    href={user.resume.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    View
                  </a>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="btn btn-ghost btn-sm"
                  >
                    Replace
                  </button>
                </div>
              </div>
            ) : (
              <div className="resume-upload">
                <Upload size={40} />
                <h4>Upload Your Resume</h4>
                <p>PDF format, max 5MB</p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-primary"
                  disabled={uploading}
                >
                  {uploading ? 'Uploading...' : 'Choose File'}
                </button>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleResumeUpload}
              accept=".pdf"
              style={{ display: 'none' }}
            />
          </div>
          {uploadSuccess && (
            <div className="upload-success">
              <CheckCircle size={16} />
              Resume uploaded successfully!
            </div>
          )}
        </div>

        {/* Upcoming Fairs */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2><Calendar size={20} /> Upcoming Career Fairs</h2>
            <Link to="/fairs" className="view-all">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="fairs-list">
            {upcomingFairs.map(fair => (
              <div key={fair.id} className="fair-item" onClick={() => navigate(`/fairs/${fair.id}`)}>
                <img src={fair.image} alt={fair.title} />
                <div className="fair-info">
                  <h4>{fair.title}</h4>
                  <p><Clock size={14} /> {fair.date} • {fair.registered} registered</p>
                </div>
                {user && isRegistered(fair.id, user.id) ? (
                  <span className="badge badge-success">Registered</span>
                ) : (
                  <span className="badge badge-info">Open</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Applications */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2><Briefcase size={20} /> Your Applications</h2>
          </div>
          <div className="applications-list">
            {userApplications.length === 0 ? (
              <div className="empty-applications">
                <FileText size={32} />
                <h4>No applications yet</h4>
                <p>Visit company booths to apply for positions</p>
                <Link to="/fairs" className="btn btn-secondary btn-sm">
                  Browse Opportunities
                </Link>
              </div>
            ) : (
              userApplications.slice(0, 5).map(app => {
                const company = companies.find(c => c.id === app.companyId);
                const position = company?.openPositions.find(p => p.id === app.positionId);
                return (
                  <div key={app.id} className="application-item">
                    <img src={company?.logo} alt={company?.name} />
                    <div className="application-info">
                      <h4>{position?.title}</h4>
                      <p>{company?.name}</p>
                    </div>
                    <span className={`badge ${getStatusBadge(app.status).class}`}>
                      {getStatusBadge(app.status).text}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2><MessageCircle size={20} /> Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <Link to="/fairs" className="action-item">
              <Calendar size={24} />
              <div>
                <h4>Browse Fairs</h4>
                <p>Find upcoming career events</p>
              </div>
              <ChevronRight size={20} />
            </Link>
            <Link to="/fairs" className="action-item">
              <Building2 size={24} />
              <div>
                <h4>Company Booths</h4>
                <p>Explore company profiles</p>
              </div>
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
