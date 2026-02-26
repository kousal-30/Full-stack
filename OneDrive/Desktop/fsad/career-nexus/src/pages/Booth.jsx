import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  ArrowLeft, MapPin, Users, MessageCircle, FileText,
  CheckCircle, Clock, Briefcase, Send, Building2
} from 'lucide-react';
import ChatWidget from '../components/chat/ChatWidget';
import './Booth.css';

const Booth = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { getCompany, submitApplication, getUserApplications } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('positions');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applicationSent, setApplicationSent] = useState(false);

  const company = getCompany(parseInt(id));
  const userApplications = user ? getUserApplications(user.id) : [];

  if (!company) {
    return (
      <div className="not-found">
        <h2>Company Not Found</h2>
        <Link to="/fairs" className="btn btn-primary">Back to Fairs</Link>
      </div>
    );
  }

  const hasApplied = (positionId) => {
    return userApplications.some(app => app.positionId === positionId && app.companyId === company.id);
  };

  const handleApply = (position) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!user.resume) {
      alert('Please upload your resume first from your dashboard');
      return;
    }
    setSelectedPosition(position);
    setShowApplyModal(true);
  };

  const submitApplicationHandler = () => {
    if (!selectedPosition || !user) return;

    submitApplication(
      selectedPosition.id,
      company.id,
      user.id,
      user.resume,
      coverLetter
    );

    setShowApplyModal(false);
    setApplicationSent(true);
    setSelectedPosition(null);
    setCoverLetter('');
    
    setTimeout(() => setApplicationSent(false), 3000);
  };

  return (
    <div className="booth-page">
      <div className="booth-header">
        <div className="container">
          <Link to="/fairs" className="back-link">
            <ArrowLeft size={20} />
            Back to Fairs
          </Link>

          <div className="booth-header-content">
            <div className="booth-logo-lg">
              <img src={company.logo} alt={company.name} />
            </div>
            <div className="booth-header-info">
              <h1>{company.name}</h1>
              <div className="booth-meta">
                <span className="tag">{company.industry}</span>
                <span className="meta-item">
                  <Users size={16} />
                  {company.size} employees
                </span>
                <span className="meta-item">
                  <MapPin size={16} />
                  Booth {company.boothNumber}
                </span>
              </div>
            </div>
            {company.chatEnabled && (
              <div className="booth-chat-btn">
                <MessageCircle size={20} />
                Chat Available
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="booth-content">
        <div className="container">
          <div className="booth-grid">
            <div className="booth-main">
              <div className="tabs">
                <button 
                  className={`tab ${activeTab === 'positions' ? 'active' : ''}`}
                  onClick={() => setActiveTab('positions')}
                >
                  <Briefcase size={18} />
                  Open Positions ({company.openPositions.length})
                </button>
                <button 
                  className={`tab ${activeTab === 'about' ? 'active' : ''}`}
                  onClick={() => setActiveTab('about')}
                >
                  <Building2 size={18} />
                  About
                </button>
              </div>

              {activeTab === 'positions' && (
                <div className="positions-list">
                  {company.openPositions.map((position) => (
                    <div key={position.id} className="position-card">
                      <div className="position-header">
                        <h3>{position.title}</h3>
                        {hasApplied(position.id) && (
                          <span className="badge badge-success">Applied</span>
                        )}
                      </div>
                      <div className="position-details">
                        <span><Clock size={14} /> {position.type}</span>
                        <span><MapPin size={14} /> {position.location}</span>
                        <span><Users size={14} /> {position.applicants} applicants</span>
                      </div>
                      {hasApplied(position.id) ? (
                        <button className="btn btn-ghost btn-sm" disabled>
                          <CheckCircle size={16} />
                          Applied
                        </button>
                      ) : (
                        <button 
                          className="btn btn-primary btn-sm"
                          onClick={() => handleApply(position)}
                        >
                          Apply Now
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'about' && (
                <div className="about-section">
                  <h3>About {company.name}</h3>
                  <p>{company.about}</p>
                  
                  <h3>Benefits</h3>
                  <div className="benefits-grid">
                    {company.benefits.map((benefit, index) => (
                      <div key={index} className="benefit-item">
                        <CheckCircle size={16} />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="booth-sidebar">
              <div className="sidebar-card">
                <h3>Company Overview</h3>
                <p>{company.description}</p>
                <div className="sidebar-stats">
                  <div className="sidebar-stat">
                    <span className="stat-value">{company.openPositions.length}</span>
                    <span className="stat-label">Open Positions</span>
                  </div>
                  <div className="sidebar-stat">
                    <span className="stat-value">{company.size}</span>
                    <span className="stat-label">Company Size</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {company.chatEnabled && <ChatWidget companyId={company.id} />}

      {/* Application Modal */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Apply for {selectedPosition?.title}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowApplyModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="application-summary">
                <img src={company.logo} alt={company.name} />
                <div>
                  <h4>{company.name}</h4>
                  <p>{selectedPosition?.title} • {selectedPosition?.location}</p>
                </div>
              </div>

              <div className="input-group">
                <label>Resume (will be attached)</label>
                <div className="resume-attachment">
                  <FileText size={20} />
                  <span>{user?.resume?.name || 'No resume uploaded'}</span>
                </div>
              </div>

              <div className="input-group">
                <label>Cover Letter (Optional)</label>
                <textarea
                  rows={5}
                  placeholder="Tell the company why you're interested..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowApplyModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={submitApplicationHandler}>
                <Send size={16} />
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}

      {applicationSent && (
        <div className="toast-container">
          <div className="toast toast-success">
            <CheckCircle size={18} />
            Application submitted successfully!
          </div>
        </div>
      )}
    </div>
  );
};

export default Booth;
