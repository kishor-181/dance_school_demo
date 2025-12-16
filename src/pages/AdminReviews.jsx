import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import './AdminPages.css';

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const data = await adminService.getReviews();
      setReviews(data.reviews || data || []);
    } catch (err) {
      setError(err.message || 'Failed to load reviews');
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError('');
      await adminService.updateReviewStatus(id, newStatus);
      setReviews(reviews.map(review => 
        review.id === id ? { ...review, status: newStatus } : review
      ));
    } catch (err) {
      setError(err.message || 'Failed to update review status');
    }
  };

  const handleDeleteReview = async (id) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await adminService.deleteReview(id);
        setReviews(reviews.filter(review => review.id !== id));
      } catch (err) {
        setError(err.message || 'Failed to delete review');
      }
    }
  };

  const filteredReviews = filter === 'all' 
    ? reviews 
    : reviews.filter(review => review.status === filter);

  const getStarRating = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const getAverageRating = () => {
    const approvedReviews = reviews.filter(r => r.status === 'approved');
    if (approvedReviews.length === 0) return 0;
    const sum = approvedReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / approvedReviews.length).toFixed(1);
  };

  return (
    <div className="modern-page">
      <div className="page-header-modern">
        <div className="header-content">
          <h1>⭐ Reviews Management</h1>
          <p>Manage student feedback and ratings</p>
        </div>
        <div className="review-stats">
          <div className="stat-item">
            <span className="stat-number">{getAverageRating()}</span>
            <span className="stat-label">Avg Rating</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{reviews.filter(r => r.status === 'approved').length}</span>
            <span className="stat-label">Approved</span>
          </div>
        </div>
      </div>

      {error && <div className="error-message" style={{ padding: '10px', margin: '10px', background: '#fee', color: '#c00', borderRadius: '4px' }}>{error}</div>}
      {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Loading reviews...</div>}

      <div className="review-filters">
        <button 
          onClick={() => setFilter('all')} 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          All Reviews ({reviews.length})
        </button>
        <button 
          onClick={() => setFilter('pending')} 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
        >
          Pending ({reviews.filter(r => r.status === 'pending').length})
        </button>
        <button 
          onClick={() => setFilter('approved')} 
          className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
        >
          Approved ({reviews.filter(r => r.status === 'approved').length})
        </button>
        <button 
          onClick={() => setFilter('rejected')} 
          className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
        >
          Rejected ({reviews.filter(r => r.status === 'rejected').length})
        </button>
      </div>

      <div className="reviews-grid">
        {filteredReviews.map(review => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div className="student-info">
                <h4>{review.student}</h4>
                <span className="class-name">{review.class}</span>
              </div>
              <div className="review-rating">
                <span className="stars">{getStarRating(review.rating)}</span>
                <span className="rating-number">{review.rating}/5</span>
              </div>
            </div>
            
            <div className="review-content">
              <p>"{review.comment}"</p>
            </div>
            
            <div className="review-footer">
              <span className="review-date">📅 {review.date}</span>
              <div className="review-status-actions">
                <span className={`status-badge ${review.status}`}>
                  {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                </span>
                {review.status === 'pending' && (
                  <div className="action-buttons">
                    <button 
                      onClick={() => handleStatusChange(review.id, 'approved')}
                      className="approve-btn"
                    >
                      ✅ Approve
                    </button>
                    <button 
                      onClick={() => handleStatusChange(review.id, 'rejected')}
                      className="reject-btn"
                    >
                      ❌ Reject
                    </button>
                  </div>
                )}
                <button 
                  onClick={() => handleDeleteReview(review.id)}
                  className="delete-review-btn"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="no-reviews">
          <div className="no-reviews-icon">📝</div>
          <h3>No reviews found</h3>
          <p>No reviews match the current filter.</p>
        </div>
      )}
    </div>
  );
}

export default AdminReviews;