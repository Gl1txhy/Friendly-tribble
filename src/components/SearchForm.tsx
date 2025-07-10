import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { SearchFilters } from '../types';
import { states } from '../data/mockData';

interface SearchFormProps {
  onSearch: (filters: Partial<SearchFilters>) => void;
  filters: SearchFilters;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, filters }) => {
  const [localCity, setLocalCity] = useState(filters.city);
  const [localState, setLocalState] = useState(filters.state);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      city: localCity,
      state: localState
    });
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="city">City</label>
        <input
          id="city"
          type="text"
          placeholder="Enter city name..."
          value={localCity}
          onChange={(e) => setLocalCity(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="state">State</label>
        <select
          id="state"
          value={localState}
          onChange={(e) => setLocalState(e.target.value)}
        >
          <option value="">All States</option>
          {states.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>&nbsp;</label>
        <button type="submit" className="btn btn-primary">
          <Search size={20} />
          Search Activities
        </button>
      </div>
    </form>
  );
};

export default SearchForm;