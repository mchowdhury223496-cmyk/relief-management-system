import { useEffect, useState } from 'react';
import API from '../services/api';
import './userDashboard.css';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState({ totalDonations: 0, activeEvents: 0, recentActivity: [] });
  const [donations, setDonations] = useState([]);
  const [events, setEvents] = useState([]);
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [donationForm, setDonationForm] = useState({ type: 'money', amount: '', anonymous: false, event_id: '' });
  const [feedbackForm, setFeedbackForm] = useState({ subject: '', message: '' });
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [profileUpdating, setProfileUpdating] = useState(false);

  useEffect(() => {
    fetchOverview();
    fetchDonations();
    fetchEvents();
    fetchProfile();
    fetchNotifications();
  }, []);

  const fetchOverview = async () => {
    try {
      const res = await API.get('/user/overview');
      setOverview(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDonations = async () => {
    setLoading(true);
    try {
      const res = await API.get('/user/donations');
      setDonations(res.data.donations || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const res = await API.get('/events');
      setEvents(res.data.events || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await API.get('/user/profile');
      setProfile(res.data.user);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/user/notifications');
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/donations', donationForm);
      setDonationForm({ type: 'money', amount: '', anonymous: false, event_id: '' });
      fetchDonations();
      fetchOverview();
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!profile.name || !profile.email) {
      alert('Please fill in all fields');
      return;
    }
    setProfileUpdating(true);
    try {
      const res = await API.put('/user/profile', {
        name: profile.name,
        email: profile.email
      });
      alert('Profile updated successfully');
      fetchProfile();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileUpdating(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/feedback', feedbackForm);
      setFeedbackForm({ subject: '', message: '' });
      alert('Feedback submitted');
    } catch (err) {
      console.error(err);
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await API.put(`/user/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  const ongoingEvents = events.filter(e => new Date(e.date) >= new Date());
  const upcomingEvents = events.filter(e => new Date(e.date) > new Date()); // future only
  const unreadNotifications = notifications.filter(n => !n.read_status).length;

  const getSidebarButtonStyle = (tabName) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    marginBottom: '12px',
    padding: '14px 16px',
    background: activeTab === tabName ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#fff',
    color: activeTab === tabName ? '#fff' : '#333',
    border: activeTab === tabName ? 'none' : '1px solid #e0e0e0',
    cursor: 'pointer',
    borderRadius: '8px',
    fontWeight: activeTab === tabName ? '600' : '500',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxShadow: activeTab === tabName ? '0 4px 12px rgba(102, 126, 234, 0.4)' : 'none',
  });

  const getIconForTab = (tabName) => {
    const icons = {
      overview: '📊',
      donate: '❤️',
      history: '📜',
      events: '📅',
      profile: '👤',
      feedback: '💬',
    };
    return icons[tabName] || '•';
  };

  return (
    <div className="user-dashboard-container">
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <h3>🎯 Dashboard</h3>
        </div>
        {['overview', 'donate', 'history', 'events', 'profile', 'feedback'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={getSidebarButtonStyle(tab)}
            className={activeTab === tab ? 'sidebar-btn active' : 'sidebar-btn'}
          >
            <span>{getIconForTab(tab)}</span>
            <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
          </button>
        ))}
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="content-section">
            <div className="section-header">
              <h2>📊 Welcome Back!</h2>
              <p>Here's your donation impact at a glance</p>
            </div>
            <div className="overview-cards">
              <div className="overview-card">
                <div className="card-icon">💵</div>
                <h3>Total Donated</h3>
                <p className="card-value">${overview.totalDonations || 0}</p>
                <span className="card-subtitle">Your contribution</span>
              </div>
              <div className="overview-card">
                <div className="card-icon">🎯</div>
                <h3>Active Events</h3>
                <p className="card-value">{overview.activeEvents || 0}</p>
                <span className="card-subtitle">Ongoing campaigns</span>
              </div>
              <div className="overview-card">
                <div className="card-icon">⏱️</div>
                <h3>Recent Donations</h3>
                <p className="card-value">{overview.recentActivity?.length || 0}</p>
                <span className="card-subtitle">Last 5 activities</span>
              </div>
            </div>
            {overview.recentActivity && overview.recentActivity.length > 0 && (
              <div className="recent-activity-section">
                <h3>📈 Recent Activity</h3>
                <div className="activity-list">
                  {overview.recentActivity.map((act, i) => (
                    <div key={i} className="activity-item">
                      <div className="activity-icon">
                        {act.type === 'money' ? '💰' : '📦'}
                      </div>
                      <div className="activity-details">
                        <p className="activity-type">{act.type === 'money' ? 'Monetary Donation' : 'Item Donation'}</p>
                        <p className="activity-date">{new Date(act.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="activity-amount">${act.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'donate' && (
          <div className="content-section">
            <div className="section-header">
              <h2>❤️ Make a Donation</h2>
              <p>Your generosity makes a real difference in people's lives</p>
            </div>
            <form onSubmit={handleDonate} className="form-container donation-form">
              <div className="form-group">
                <label>Donation Type</label>
                <select value={donationForm.type} onChange={e => setDonationForm({...donationForm, type: e.target.value})}>
                  <option value="money">💵 Monetary Donation</option>
                  <option value="items">📦 Items Donation</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount</label>
                <input 
                  type="number" 
                  step="0.01"
                  placeholder="Enter amount" 
                  value={donationForm.amount} 
                  onChange={e => setDonationForm({...donationForm, amount: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Select Event (Optional)</label>
                <select value={donationForm.event_id} onChange={e => setDonationForm({...donationForm, event_id: e.target.value})}>
                  <option value="">🌍 General Relief</option>
                  {events.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={donationForm.anonymous} 
                    onChange={e => setDonationForm({...donationForm, anonymous: e.target.checked})} 
                  />
                  <span>Make this donation anonymous</span>
                </label>
              </div>
              <button type="submit" className="btn-primary">Donate Now</button>
            </form>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="content-section">
            <div className="section-header">
              <h2>📜 Donation History</h2>
              <p>Track all your contributions over time</p>
            </div>
            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading your donation history...</p>
              </div>
            ) : donations.length === 0 ? (
              <div className="empty-state">
                <p>No donations yet. Start making a difference today!</p>
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Event</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map(d => (
                      <tr key={d.id}>
                        <td><span className="type-badge">{d.type === 'money' ? '💵' : '📦'} {d.type}</span></td>
                        <td className="amount-cell">${d.amount}</td>
                        <td>{d.event_name || '🌍 General'}</td>
                        <td>{new Date(d.created_at).toLocaleDateString()}</td>
                        <td><span className={`status-badge ${d.anonymous ? 'anonymous' : 'public'}`}>{d.anonymous ? '🔒 Anonymous' : '👤 Public'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'events' && (
          <div className="content-section">
            <div className="section-header">
              <h2>📅 Relief Events</h2>
              <p>Browse and support ongoing campaigns</p>
            </div>
            <div className="events-container">
              {ongoingEvents.length > 0 && (
                <div className="events-section">
                  <h3>🔴 Ongoing Events</h3>
                  <div className="events-grid">
                    {ongoingEvents.map(e => (
                      <div key={e.id} className="event-card" onClick={() => setSelectedEvent(e)}>
                        <div className="event-status">Active</div>
                        <h4>{e.name}</h4>
                        <p className="event-date">📅 {new Date(e.date).toLocaleDateString()}</p>
                        <button className="btn-details">View Details →</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {upcomingEvents.length > 0 && (
                <div className="events-section">
                  <h3>🔵 Upcoming Events</h3>
                  <div className="events-grid">
                    {upcomingEvents.map(e => (
                      <div key={e.id} className="event-card upcoming" onClick={() => setSelectedEvent(e)}>
                        <div className="event-status upcoming">Upcoming</div>
                        <h4>{e.name}</h4>
                        <p className="event-date">📅 {new Date(e.date).toLocaleDateString()}</p>
                        <button className="btn-details">View Details →</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {selectedEvent && (
                <div className="event-modal-overlay" onClick={() => setSelectedEvent(null)}>
                  <div className="event-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                      <h2>{selectedEvent.name}</h2>
                      <button className="close-btn" onClick={() => setSelectedEvent(null)}>✕</button>
                    </div>
                    <div className="modal-body">
                      <p><strong>📅 Date:</strong> {new Date(selectedEvent.date).toLocaleString()}</p>
                      <p><strong>📝 Description:</strong> {selectedEvent.description}</p>
                    </div>
                    <div className="modal-footer">
                      <button className="btn-secondary" onClick={() => setSelectedEvent(null)}>Close</button>
                      <button className="btn-primary" onClick={() => { setActiveTab('donate'); setSelectedEvent(null); }}>Donate to this Event</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="content-section">
            <div className="section-header">
              <h2>👤 My Profile</h2>
              <p>Manage your account information</p>
            </div>
            <form onSubmit={handleProfileUpdate} className="form-container">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  value={profile.name} 
                  onChange={e => setProfile({...profile, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={profile.email} 
                  onChange={e => setProfile({...profile, email: e.target.value})} 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={profileUpdating}
                style={{
                  opacity: profileUpdating ? 0.6 : 1,
                  cursor: profileUpdating ? 'not-allowed' : 'pointer',
                }}
              >
                {profileUpdating ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="content-section">
            <div className="section-header">
              <h2>💬 Send Feedback</h2>
              <p>Help us improve your experience</p>
            </div>
            <form onSubmit={handleFeedbackSubmit} className="form-container">
              <div className="form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  placeholder="What is your feedback about?" 
                  value={feedbackForm.subject} 
                  onChange={e => setFeedbackForm({...feedbackForm, subject: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                  placeholder="Tell us your thoughts..." 
                  value={feedbackForm.message} 
                  onChange={e => setFeedbackForm({...feedbackForm, message: e.target.value})} 
                  required 
                />
              </div>
              <button type="submit" className="btn-primary">Submit Feedback</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
