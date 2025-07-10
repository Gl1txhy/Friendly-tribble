import React, { useState, useEffect } from 'react';
import { Activity } from '../types';

interface MapComponentProps {
  activities: Activity[];
}

// Simplified map component - in production, you'd use @google-maps/react-wrapper
const MapComponent: React.FC<MapComponentProps> = ({ activities }) => {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  // Mock Google Maps functionality for demo
  useEffect(() => {
    console.log('Map would show activities:', activities.map(a => a.location));
  }, [activities]);

  return (
    <div className="map-container">
      <div className="map-header">
        <h3>Activity Locations</h3>
        <p>{activities.length} activities on map</p>
      </div>
      
      <div className="map-content">
        {/* This would contain the actual Google Maps component */}
        <div className="map-placeholder">
          <div className="map-info">
            <h4>Interactive Map</h4>
            <p>📍 {activities.length} activities displayed</p>
            <div className="map-cities">
              {Array.from(new Set(activities.map(a => `${a.location.city}, ${a.location.state}`)))
                .slice(0, 5)
                .map(city => (
                  <div key={city} className="city-badge">{city}</div>
                ))}
            </div>
          </div>
          
          <div className="map-controls">
            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-color free"></span>
                <span>Free Events</span>
              </div>
              <div className="legend-item">
                <span className="legend-color paid"></span>
                <span>Paid Events</span>
              </div>
              <div className="legend-item">
                <span className="legend-color top"></span>
                <span>Top Events</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Activity Quick List */}
      <div className="map-activities">
        <h4>Quick View</h4>
        <div className="activity-list">
          {activities.slice(0, 3).map(activity => (
            <div 
              key={activity.id} 
              className="activity-item"
              onClick={() => setSelectedActivity(activity)}
            >
              <div className="activity-name">{activity.title}</div>
              <div className="activity-location-text">
                {activity.location.city}, {activity.location.state}
              </div>
              <div className="activity-type">
                {activity.isFree ? 'Free' : `$${activity.price}`} • {activity.category}
              </div>
            </div>
          ))}
          {activities.length > 3 && (
            <div className="more-activities">
              +{activities.length - 3} more activities
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapComponent;