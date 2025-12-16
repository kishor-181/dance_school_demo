import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import './AdminPages.css';

function AdminStaff() {
  const [staff, setStaff] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newStaff, setNewStaff] = useState({ name: '', role: '', email: '', phone: '', avatar: '👨‍🏫' });

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const data = await adminService.getStaff();
      setStaff(data.staff || data || []);
    } catch (err) {
      setError(err.message || 'Failed to load staff');
      console.error('Error fetching staff:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const response = await adminService.createStaff(newStaff);
      setStaff([...staff, response.staff || response]);
      setNewStaff({ name: '', role: '', email: '', phone: '', avatar: '👨‍🏫' });
      setShowAddForm(false);
    } catch (err) {
      setError(err.message || 'Failed to create staff member');
    }
  };

  const handleDeleteStaff = async (id) => {
    if (window.confirm('Are you sure you want to delete this staff member?')) {
      try {
        await adminService.deleteStaff(id);
        setStaff(staff.filter(s => s.id !== id));
      } catch (err) {
        setError(err.message || 'Failed to delete staff member');
      }
    }
  };

  return (
    <div className="modern-page">
      <div className="page-header-modern">
        <div className="header-content">
          <h1>👥 Staff Management</h1>
          <p>Manage your dance instructors and staff members</p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="modern-add-btn">
          <span>+</span> Add Staff
        </button>
      </div>

      {error && <div className="error-message" style={{ padding: '10px', margin: '10px', background: '#fee', color: '#c00', borderRadius: '4px' }}>{error}</div>}
      {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Loading staff...</div>}

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Staff Member</h2>
            <form onSubmit={handleAddStaff}>
              <input
                type="text"
                placeholder="Name"
                value={newStaff.name}
                onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Role"
                value={newStaff.role}
                onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newStaff.email}
                onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Phone"
                value={newStaff.phone}
                onChange={(e) => setNewStaff({...newStaff, phone: e.target.value})}
                required
              />
              <div className="modal-actions">
                <button type="submit">Add Staff</button>
                <button type="button" onClick={() => setShowAddForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="staff-grid">
        {staff.map(member => (
          <div key={member.id} className="staff-card">
            <div className="staff-avatar">{member.avatar}</div>
            <div className="staff-info">
              <h3>{member.name}</h3>
              <p className="staff-role">{member.role}</p>
              <div className="contact-info">
                <span>📧 {member.email}</span>
                <span>📞 {member.phone}</span>
              </div>
            </div>
            <button 
              onClick={() => handleDeleteStaff(member.id)} 
              className="delete-staff-btn"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminStaff;