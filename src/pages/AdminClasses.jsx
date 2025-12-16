import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import './AdminPages.css';

function AdminClasses() {
  const [classes, setClasses] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newClass, setNewClass] = useState({ 
    name: '', instructor: '', time: '', duration: '', level: 'Beginner', students: 0, icon: '💃' 
  });

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const data = await adminService.getClasses();
      setClasses(data.classes || data || []);
    } catch (err) {
      setError(err.message || 'Failed to load classes');
      console.error('Error fetching classes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClass = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const response = await adminService.createClass(newClass);
      setClasses([...classes, response.class || response]);
      setNewClass({ name: '', instructor: '', time: '', duration: '', level: 'Beginner', students: 0, icon: '💃' });
      setShowAddForm(false);
    } catch (err) {
      setError(err.message || 'Failed to create class');
    }
  };

  const handleDeleteClass = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await adminService.deleteClass(id);
        setClasses(classes.filter(c => c.id !== id));
      } catch (err) {
        setError(err.message || 'Failed to delete class');
      }
    }
  };

  return (
    <div className="modern-page">
      <div className="page-header-modern">
        <div className="header-content">
          <h1>💃 Classes Management</h1>
          <p>Manage dance classes and schedules</p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="modern-add-btn">
          <span>+</span> Add Class
        </button>
      </div>

      {error && <div className="error-message" style={{ padding: '10px', margin: '10px', background: '#fee', color: '#c00', borderRadius: '4px' }}>{error}</div>}
      {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Loading classes...</div>}

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Class</h2>
            <form onSubmit={handleAddClass}>
              <input
                type="text"
                placeholder="Class Name"
                value={newClass.name}
                onChange={(e) => setNewClass({...newClass, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Instructor"
                value={newClass.instructor}
                onChange={(e) => setNewClass({...newClass, instructor: e.target.value})}
                required
              />
              <input
                type="time"
                value={newClass.time}
                onChange={(e) => setNewClass({...newClass, time: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Duration (e.g., 60 min)"
                value={newClass.duration}
                onChange={(e) => setNewClass({...newClass, duration: e.target.value})}
                required
              />
              <select
                value={newClass.level}
                onChange={(e) => setNewClass({...newClass, level: e.target.value})}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <input
                type="number"
                placeholder="Max Students"
                value={newClass.students}
                onChange={(e) => setNewClass({...newClass, students: parseInt(e.target.value)})}
                required
              />
              <div className="modal-actions">
                <button type="submit">Add Class</button>
                <button type="button" onClick={() => setShowAddForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="classes-grid">
        {classes.map(classItem => (
          <div key={classItem.id} className="class-card">
            <div className="class-header">
              <div className="class-icon">{classItem.icon}</div>
              <span className={`class-level ${classItem.level.toLowerCase()}`}>{classItem.level}</span>
            </div>
            <div className="class-content">
              <h3>{classItem.name}</h3>
              <div className="class-details">
                <span>👨‍🏫 {classItem.instructor}</span>
                <span>🕐 {classItem.time}</span>
                <span>⏱️ {classItem.duration}</span>
                <span>👥 {classItem.students} students</span>
              </div>
            </div>
            <div className="class-actions">
              <button className="edit-btn">✏️ Edit</button>
              <button onClick={() => handleDeleteClass(classItem.id)} className="delete-class-btn">
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminClasses;