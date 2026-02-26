import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Calendar, Clock, Users, Building2, Search, 
  Filter, ChevronRight, MapPin
} from 'lucide-react';
import './Fairs.css';

const Fairs = () => {
  const { user } = useAuth();
  const { careerFairs, companies, isRegistered, registerForFair } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');

  const filteredFairs = careerFairs.filter(fair => {
    const matchesSearch = fair.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fair.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleRegister = (fairId) => {
    if (!user) {
      alert('Please login to register for career fairs');
      return;
    }
    registerForFair(fairId, user.id);
  };

  return (
    <div className="fairs-page">
      <div className="fairs-hero">
        <div className="container">
          <h1>Career Fairs</h1>
          <p>Discover virtual career fairs and connect with top employers</p>
          
          <div className="fairs-search">
            <div className="search-input">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search career fairs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="fairs-content">
        <div className="container">
          <div className="fairs-grid">
            {filteredFairs.map((fair, index) => (
              <div 
                key={fair.id} 
                className="fair-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="fair-image">
                  <img src={fair.image} alt={fair.title} />
                  <div className="fair-overlay">
                    <span className="badge badge-info">{fair.status}</span>
                  </div>
                </div>
                
                <div className="fair-body">
                  <h3>{fair.title}</h3>
                  <p className="fair-desc">{fair.description}</p>
                  
                  <div className="fair-meta">
                    <div className="meta-item">
                      <Calendar size={16} />
                      <span>{new Date(fair.date).toLocaleDateString('en-US', { 
                        month: 'long', day: 'numeric', year: 'numeric' 
                      })}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={16} />
                      <span>{fair.time}</span>
                    </div>
                    <div className="meta-item">
                      <MapPin size={16} />
                      <span>{fair.location}</span>
                    </div>
                    <div className="meta-item">
                      <Users size={16} />
                      <span>{fair.registered} registered</span>
                    </div>
                  </div>

                  <div className="fair-companies">
                    <div className="company-avatars">
                      {fair.companies.slice(0, 4).map((companyId, i) => {
                        const company = companies.find(c => c.id === companyId);
                        return (
                          <img 
                            key={i}
                            src={company?.logo} 
                            alt={company?.name}
                            title={company?.name}
                          />
                        );
                      })}
                    </div>
                    <span>{fair.companies.length} companies attending</span>
                  </div>

                  <div className="fair-actions">
                    <Link to={`/fairs/${fair.id}`} className="btn btn-secondary">
                      View Details
                    </Link>
                    {user && isRegistered(fair.id, user.id) ? (
                      <span className="registered-badge">
                        ✓ Registered
                      </span>
                    ) : (
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleRegister(fair.id)}
                      >
                        Register Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFairs.length === 0 && (
            <div className="no-results">
              <Calendar size={48} />
              <h3>No career fairs found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Fairs;
