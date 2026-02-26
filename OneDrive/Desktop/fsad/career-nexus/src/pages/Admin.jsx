import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Calendar, Building2, Users, Plus, Trash2, Edit,
  BarChart3, Settings, ChevronRight, X, CheckCircle
} from 'lucide-react';
import './Admin.css';

const Admin = () => {
  const { user } = useAuth();
  const { careerFairs, companies, registrations, applications, addCareerFair, deleteCareerFair } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('fairs');
  const [showAddFair, setShowAddFair] = useState(false);
  const [newFair, setNewFair] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: 'Virtual Event',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
  });

  // Redirect if not admin
  if (user?.role !== 'admin') {
    navigate('/dashboard');
    return null;
  }

  const handleAddFair = (e) => {
    e.preventDefault();
    if (!newFair.title || !newFair.date || !newFair.time) {
      alert('Please fill in all required fields');
      return;
    }

    addCareerFair({
      ...newFair,
      companies: [],
      schedule: []
    });

    setShowAddFair(false);
    setNewFair({
      title: '',
      description: '',
      date: '',
      time: '',
      location: 'Virtual Event',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
    });
  };

  const handleDeleteFair = (id) => {
    if (confirm('Are you sure you want to delete this career fair?')) {
      deleteCareerFair(id);
    }
  };

  const totalRegistrations = registrations.length;
  const totalApplications = applications.length;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Manage career fairs, companies, and view analytics</p>
        </div>
      </div>

      <div className="admin-content">
        <div className="container">
          {/* Stats */}
          <div className="admin-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <Calendar size={24} />
              </div>
              <div className="stat-content">
                <h3>{careerFairs.length}</h3>
                <p>Career Fairs</p>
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
                <Users size={24} />
              </div>
              <div className="stat-content">
                <h3>{totalRegistrations}</h3>
                <p>Registrations</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon success">
                <BarChart3 size={24} />
              </div>
              <div className="stat-content">
                <h3>{totalApplications}</h3>
                <p>Applications</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="admin-tabs">
            <button 
              className={`tab ${activeTab === 'fairs' ? 'active' : ''}`}
              onClick={() => setActiveTab('fairs')}
            >
              <Calendar size={18} />
              Career Fairs
            </button>
            <button 
              className={`tab ${activeTab === 'companies' ? 'active' : ''}`}
              onClick={() => setActiveTab('companies')}
            >
              <Building2 size={18} />
              Companies
            </button>
          </div>

          {/* Fairs Tab */}
          {activeTab === 'fairs' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Manage Career Fairs</h2>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowAddFair(true)}
                >
                  <Plus size={18} />
                  Add Career Fair
                </button>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Date</th>
                      <th>Companies</th>
                      <th>Registered</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {careerFairs.map(fair => (
                      <tr key={fair.id}>
                        <td>
                          <div className="event-cell">
                            <img src={fair.image} alt={fair.title} />
                            <span>{fair.title}</span>
                          </div>
                        </td>
                        <td>{new Date(fair.date).toLocaleDateString()}</td>
                        <td>{fair.companies.length}</td>
                        <td>{fair.registered}</td>
                        <td>
                          <span className={`badge badge-${fair.status === 'upcoming' ? 'info' : 'success'}`}>
                            {fair.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button 
                              className="btn btn-ghost btn-sm"
                              onClick={() => navigate(`/fairs/${fair.id}`)}
                            >
                              <ChevronRight size={16} />
                            </button>
                            <button 
                              className="btn btn-ghost btn-sm"
                              onClick={() => handleDeleteFair(fair.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Companies Tab */}
          {activeTab === 'companies' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Participating Companies</h2>
              </div>

              <div className="companies-grid">
                {companies.map(company => (
                  <div key={company.id} className="company-admin-card">
                    <img src={company.logo} alt={company.name} />
                    <div className="company-admin-info">
                      <h3>{company.name}</h3>
                      <p>{company.industry}</p>
                      <span className="meta">{company.openPositions.length} open positions</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Fair Modal */}
      {showAddFair && (
        <div className="modal-overlay" onClick={() => setShowAddFair(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create Career Fair</h3>
              <button 
                className="btn btn-ghost btn-sm"
                onClick={() => setShowAddFair(false)}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddFair}>
              <div className="modal-body">
                <div className="input-group">
                  <label>Event Title *</label>
                  <input
                    type="text"
                    value={newFair.title}
                    onChange={(e) => setNewFair({...newFair, title: e.target.value})}
                    placeholder="e.g., Tech Career Expo 2026"
                  />
                </div>
                <div className="input-group">
                  <label>Description</label>
                  <textarea
                    rows={3}
                    value={newFair.description}
                    onChange={(e) => setNewFair({...newFair, description: e.target.value})}
                    placeholder="Describe the career fair..."
                  />
                </div>
                <div className="input-row">
                  <div className="input-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      value={newFair.date}
                      onChange={(e) => setNewFair({...newFair, date: e.target.value})}
                    />
                  </div>
                  <div className="input-group">
                    <label>Time *</label>
                    <input
                      type="text"
                      value={newFair.time}
                      onChange={(e) => setNewFair({...newFair, time: e.target.value})}
                      placeholder="e.g., 10:00 AM - 6:00 PM"
                    />
                  </div>
                </div>
                <div className="input-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={newFair.location}
                    onChange={(e) => setNewFair({...newFair, location: e.target.value})}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAddFair(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <CheckCircle size={16} />
                  Create Fair
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
