import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { adminService } from '../services/adminService';
import AdminStaff from './AdminStaff';
import AdminEvents from './AdminEvents';
import AdminClasses from './AdminClasses';
import AdminReviews from './AdminReviews';
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    totalClasses: 0,
    totalEvents: 0,
    trainers: 0,
    activeStudents: 0,
    reviews: 0,
    enrollments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    
    // Fetch dashboard stats
    const fetchStats = async () => {
      try {
        const data = await adminService.getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'staff', icon: '👥', label: 'Staff' },
    { id: 'events', icon: '🎭', label: 'Events' },
    { id: 'classes', icon: '💃', label: 'Classes' },
    { id: 'reviews', icon: '⭐', label: 'Reviews' }
  ];

  return (
    <div className="modern-admin">
      <div className={`floating-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="brand-section">
          <div className="logo-circle">🩰</div>
          <h2 className="brand-text">Dance Admin</h2>
        </div>
        
        <nav className="nav-menu">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-button">
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="main-content">
        <header className="top-header">
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <div className="header-title">
            <h1>{menuItems.find(item => item.id === activeSection)?.label}</h1>
          </div>
          <div className="admin-info">
            <div className="notification-bell">🔔</div>
            <div className="admin-avatar">A</div>
          </div>
        </header>

        <main className="content-area">
          {activeSection === 'dashboard' && (
            <div className="dashboard-content">
              <div className="metrics-grid">
                <div className="metric-card classes">
                  <div className="metric-icon">💃</div>
                  <div className="metric-info">
                    <h3>{stats.totalClasses}</h3>
                    <p>Total Classes</p>
                  </div>
                </div>
                <div className="metric-card events">
                  <div className="metric-icon">🎭</div>
                  <div className="metric-info">
                    <h3>{stats.totalEvents}</h3>
                    <p>Total Events</p>
                  </div>
                </div>
                <div className="metric-card trainers">
                  <div className="metric-icon">👨‍🏫</div>
                  <div className="metric-info">
                    <h3>{stats.trainers}</h3>
                    <p>Trainers</p>
                  </div>
                </div>
                <div className="metric-card students">
                  <div className="metric-icon">🎓</div>
                  <div className="metric-info">
                    <h3>{stats.activeStudents}</h3>
                    <p>Active Students</p>
                  </div>
                </div>
              </div>
              
              <div className="action-cards">
                <div className="action-card" onClick={() => setActiveSection('staff')}>
                  <div className="action-icon">👥</div>
                  <h3>Manage Staff</h3>
                  <p>Add and manage instructors</p>
                </div>
                <div className="action-card" onClick={() => setActiveSection('events')}>
                  <div className="action-icon">🎭</div>
                  <h3>Manage Events</h3>
                  <p>Create and organize events</p>
                </div>
                <div className="action-card" onClick={() => setActiveSection('classes')}>
                  <div className="action-icon">💃</div>
                  <h3>Manage Classes</h3>
                  <p>Schedule new dance classes</p>
                </div>
                <div className="action-card" onClick={() => setActiveSection('reviews')}>
                  <div className="action-icon">⭐</div>
                  <h3>View Reviews</h3>
                  <p>Check student feedback</p>
                </div>
              </div>
            </div>
          )}
          
          {activeSection === 'staff' && <AdminStaff />}
          {activeSection === 'events' && <AdminEvents />}
          {activeSection === 'classes' && <AdminClasses />}
          {activeSection === 'reviews' && <AdminReviews />}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;