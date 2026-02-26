import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Calendar, Clock, Users, MapPin, ChevronRight,
  MessageCircle, Building2, ArrowLeft, CheckCircle
} from 'lucide-react';
import './FairDetail.css';

const FairDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { getFair, companies, isRegistered, registerForFair } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('booths');

  const fair = getFair(parseInt(id));

  if (!fair) {
    return (
      <div className="not-found">
        <h2>Career Fair Not Found</h2>
        <Link to="/fairs" className="btn btn-primary">Back to Fairs</Link>
      </div>
    );
  }

  const fairCompanies = fair.companies.map(cid => companies.find(c => c.id === cid)).filter(Boolean);

  const handleRegister = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    registerForFair(fair.id, user.id);
  };

  const registered = user && isRegistered(fair.id, user.id);

  return (
    <div className="fair-detail">
      <div className="fair-hero" style={{ backgroundImage: `url(${fair.image})` }}>
        <div className="fair-hero-overlay">
          <div className="container">
            <Link to="/fairs" className="back-link">
              <ArrowLeft size={20} />
              Back to Fairs
            </Link>
            
            <div className="fair-hero-content">
              <span className="badge badge-info">{fair.status}</span>
              <h1>{fair.title}</h1>
              <p>{fair.description}</p>
              
              <div className="fair-hero-meta">
                <div className="meta-item">
                  <Calendar size={20} />
                  <span>{new Date(fair.date).toLocaleDateString('en-US', { 
                    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' 
                  })}</span>
                </div>
                <div className="meta-item">
                  <Clock size={20} />
                  <span>{fair.time}</span>
                </div>
                <div className="meta-item">
                  <MapPin size={20} />
                  <span>{fair.location}</span>
                </div>
                <div className="meta-item">
                  <Users size={20} />
                  <span>{fair.registered} registered</span>
                </div>
              </div>

              {registered ? (
                <div className="registered-notice">
                  <CheckCircle size={20} />
                  You're registered for this career fair!
                </div>
              ) : (
                <button onClick={handleRegister} className="btn btn-primary btn-lg">
                  Register Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="fair-body">
        <div className="container">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'booths' ? 'active' : ''}`}
              onClick={() => setActiveTab('booths')}
            >
              <Building2 size={18} />
              Company Booths ({fairCompanies.length})
            </button>
            <button 
              className={`tab ${activeTab === 'schedule' ? 'active' : ''}`}
              onClick={() => setActiveTab('schedule')}
            >
              <Calendar size={18} />
              Schedule
            </button>
          </div>

          {activeTab === 'booths' && (
            <div className="booths-grid">
              {fairCompanies.map((company, index) => (
                <div 
                  key={company.id}
                  className="booth-card"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => navigate(`/booth/${company.id}`)}
                >
                  <div className="booth-logo">
                    <img src={company.logo} alt={company.name} />
                  </div>
                  <div className="booth-info">
                    <h3>{company.name}</h3>
                    <p className="booth-industry">{company.industry}</p>
                    <p className="booth-positions">
                      {company.openPositions.length} open positions
                    </p>
                  </div>
                  <div className="booth-action">
                    <ChevronRight size={20} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="schedule-list">
              {fair.schedule.map((item, index) => (
                <div key={index} className="schedule-item">
                  <div className="schedule-time">{item.time}</div>
                  <div className="schedule-content">
                    <h4>{item.event}</h4>
                    <p>{item.speaker}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FairDetail;
