import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import './AdminPages.css';

function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [reviews, setReviews] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [showReviews, setShowReviews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newEvent, setNewEvent] = useState({ name: '', date: '', location: '', status: 'Planning' });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await adminService.getEvents();
      setEvents(data.events || data || []);
    } catch (err) {
      setError(err.message || 'Failed to load events');
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const response = await adminService.createEvent(newEvent);
      setEvents([...events, response.event || response]);
      setNewEvent({ name: '', date: '', location: '', status: 'Planning' });
      setShowAddForm(false);
    } catch (err) {
      setError(err.message || 'Failed to create event');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await adminService.deleteEvent(id);
        setEvents(events.filter(e => e.id !== id));
      } catch (err) {
        setError(err.message || 'Failed to delete event');
      }
    }
  };

  const loadEventReviews = async (eventId) => {
    try {
      const data = await adminService.getEventReviews(eventId);
      setReviews({ ...reviews, [eventId]: data.reviews || data || [] });
      setShowReviews(eventId);
    } catch (err) {
      setError(err.message || 'Failed to load reviews');
    }
  };

  const getEventReviews = (eventId) => {
    return reviews[eventId] || [];
  };

  return (
    <div className="modern-page">
      <div className="page-header-modern">
        <div className="header-content">
          <h1>🎭 Events Management</h1>
          <p>Create and manage dance events and competitions</p>
        </div>
        <button onClick={() => setShowAddForm(true)} className="modern-add-btn">
          <span>+</span> Create Event
        </button>
      </div>

      {error && <div className="error-message" style={{ padding: '10px', margin: '10px', background: '#fee', color: '#c00', borderRadius: '4px' }}>{error}</div>}
      {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Loading events...</div>}

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Event</h2>
            <form onSubmit={handleAddEvent}>
              <input
                type="text"
                placeholder="Event Name"
                value={newEvent.name}
                onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                required
              />
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                required
              />
              <select
                value={newEvent.status}
                onChange={(e) => setNewEvent({...newEvent, status: e.target.value})}
              >
                <option value="Planning">Planning</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
              <div className="modal-actions">
                <button type="submit">Create Event</button>
                <button type="button" onClick={() => setShowAddForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showReviews && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Event Reviews</h2>
            <div className="reviews-list">
              {getEventReviews(showReviews).map(review => (
                <div key={review.id} className="review-item">
                  <h4>{review.reviewer}</h4>
                  <div className="rating">{'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}</div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setShowReviews(null)}>Close</button>
          </div>
        </div>
      )}

      <div className="events-grid">
        {events.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header">
              <div className="event-icon">{event.icon}</div>
              <span className={`event-status ${event.status.toLowerCase()}`}>{event.status}</span>
            </div>
            <div className="event-content">
              <h3>{event.name}</h3>
              <div className="event-details">
                <span>📅 {event.date}</span>
                <span>📍 {event.location}</span>
              </div>
            </div>
            <div className="event-actions">
              <button onClick={() => loadEventReviews(event.id)} className="reviews-btn">
                ⭐ Reviews
              </button>
              <button onClick={() => handleDeleteEvent(event.id)} className="delete-event-btn">
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminEvents;