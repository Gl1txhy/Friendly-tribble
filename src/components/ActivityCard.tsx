import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Star, MessageCircle, Share2 } from 'lucide-react';
import { Activity, UserExpertise } from '../types';
import { format } from 'date-fns';

interface ActivityCardProps {
  activity: Activity;
  expertise: UserExpertise[];
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, expertise }) => {
  const [showExpertise, setShowExpertise] = useState(false);
  const [showShareForm, setShowShareForm] = useState(false);
  const [newExpertise, setNewExpertise] = useState('');

  const handleShareExpertise = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExpertise.trim()) {
      // In a real app, this would make an API call
      console.log('Sharing expertise:', {
        activityId: activity.id,
        expertise: newExpertise
      });
      setNewExpertise('');
      setShowShareForm(false);
      alert('Thank you for sharing your expertise!');
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={`star ${i < rating ? 'filled' : ''}`}
        fill={i < rating ? 'currentColor' : 'none'}
      />
    ));
  };

  return (
    <div className="activity-card">
      <div className="activity-header">
        <div>
          <h3 className="activity-title">{activity.title}</h3>
          <div className="activity-badges">
            {activity.isFree && <span className="badge badge-free">Free</span>}
            {activity.isTopEvent && <span className="badge badge-top">Top Event</span>}
            <span className="badge badge-category">{activity.category}</span>
          </div>
        </div>
      </div>

      <div className="activity-meta">
        <div className="meta-item">
          <Calendar size={16} />
          <span>{formatDate(activity.date)}</span>
        </div>
        <div className="meta-item">
          <Clock size={16} />
          <span>{activity.time}</span>
        </div>
        <div className="meta-item">
          <Users size={16} />
          <span>{activity.attendeeCount} attending</span>
        </div>
      </div>

      <p className="activity-description">{activity.description}</p>

      <div className="activity-location">
        <MapPin size={16} />
        <span>{activity.location.address}, {activity.location.city}, {activity.location.state}</span>
      </div>

      <div className="activity-rating">
        <div className="rating">
          {renderStars(Math.floor(activity.rating))}
          <span className="rating-value">({activity.rating})</span>
        </div>
        <span className="organizer">by {activity.organizer}</span>
      </div>

      {!activity.isFree && activity.price && (
        <div className="activity-price">
          <strong>${activity.price}</strong>
        </div>
      )}

      <div className="activity-actions">
        <button 
          className="btn btn-secondary"
          onClick={() => setShowExpertise(!showExpertise)}
        >
          <MessageCircle size={16} />
          Local Expertise ({expertise.length})
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => setShowShareForm(!showShareForm)}
        >
          <Share2 size={16} />
          Share Expertise
        </button>
      </div>

      {showShareForm && (
        <div className="expertise-section">
          <form className="expertise-form" onSubmit={handleShareExpertise}>
            <textarea
              placeholder="Share your expertise about this location or event..."
              value={newExpertise}
              onChange={(e) => setNewExpertise(e.target.value)}
              required
            />
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Share</button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowShareForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {showExpertise && expertise.length > 0 && (
        <div className="expertise-section">
          <div className="expertise-header">
            <h4>Local Expertise</h4>
          </div>
          <div className="expertise-list">
            {expertise.map(exp => (
              <div key={exp.id} className="expertise-item">
                <div className="expertise-author">{exp.userName}</div>
                <div className="rating">
                  {renderStars(exp.rating)}
                </div>
                <div className="expertise-content">{exp.expertise}</div>
                {exp.comment && (
                  <div className="expertise-comment">"{exp.comment}"</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityCard;