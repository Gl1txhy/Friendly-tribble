import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import FilterBar from './components/FilterBar';
import ActivityCard from './components/ActivityCard';
import MapComponent from './components/MapComponent';
import { mockActivities, mockExpertise } from './data/mockData';
import { Activity, SearchFilters, UserExpertise } from './types';

function App() {
  const [activities] = useState<Activity[]>(mockActivities);
  const [expertise] = useState<UserExpertise[]>(mockExpertise);
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    state: '',
    category: 'All',
    isFree: null,
    isTopEvent: null,
    dateRange: null
  });

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      // City filter
      if (filters.city && !activity.location.city.toLowerCase().includes(filters.city.toLowerCase())) {
        return false;
      }

      // State filter
      if (filters.state && activity.location.state !== filters.state) {
        return false;
      }

      // Category filter
      if (filters.category !== 'All' && activity.category !== filters.category) {
        return false;
      }

      // Free events filter
      if (filters.isFree !== null && activity.isFree !== filters.isFree) {
        return false;
      }

      // Top events filter
      if (filters.isTopEvent !== null && activity.isTopEvent !== filters.isTopEvent) {
        return false;
      }

      return true;
    });
  }, [activities, filters]);

  const handleSearch = (newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleFilterChange = (filterType: string, value: any) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const getExpertiseForActivity = (activityId: string) => {
    return expertise.filter(exp => exp.activityId === activityId);
  };

  return (
    <Router>
      <div className="App">
        <Header />
        
        <section className="search-section">
          <div className="container">
            <SearchForm onSearch={handleSearch} filters={filters} />
          </div>
        </section>

        <main className="container">
          <div className="main-content">
            <div className="activities-section">
              <FilterBar 
                filters={filters} 
                onFilterChange={handleFilterChange}
                resultCount={filteredActivities.length}
              />
              
              <div className="activities-grid">
                {filteredActivities.length > 0 ? (
                  filteredActivities.map(activity => (
                    <ActivityCard 
                      key={activity.id} 
                      activity={activity}
                      expertise={getExpertiseForActivity(activity.id)}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <h3>No activities found</h3>
                    <p>Try adjusting your search criteria or explore different cities.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="map-section">
              <MapComponent activities={filteredActivities} />
            </div>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;