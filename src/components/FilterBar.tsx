import React from 'react';
import { SearchFilters } from '../types';
import { categories } from '../data/mockData';

interface FilterBarProps {
  filters: SearchFilters;
  onFilterChange: (filterType: string, value: any) => void;
  resultCount: number;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, resultCount }) => {
  return (
    <div className="filters-section">
      <div className="filters-header">
        <h3>Filters</h3>
        <span className="result-count">{resultCount} activities found</span>
      </div>
      
      <div className="filters">
        {/* Category Filter */}
        <div className="filter-group">
          <span className="filter-label">Category:</span>
          <div className="filter-options">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-badge ${filters.category === category ? 'active' : ''}`}
                onClick={() => onFilterChange('category', category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Event Type Filters */}
        <div className="filter-group">
          <span className="filter-label">Event Type:</span>
          <div className="filter-options">
            <button
              className={`filter-badge ${filters.isFree === true ? 'active' : ''}`}
              onClick={() => onFilterChange('isFree', filters.isFree === true ? null : true)}
            >
              Free Events
            </button>
            <button
              className={`filter-badge ${filters.isTopEvent === true ? 'active' : ''}`}
              onClick={() => onFilterChange('isTopEvent', filters.isTopEvent === true ? null : true)}
            >
              Top Events
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;