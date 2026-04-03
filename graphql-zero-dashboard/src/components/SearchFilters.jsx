import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';

function UserFiltersPanel({ filters, onFilterChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Company
        </label>
        <input
          type="text"
          value={filters.company || ''}
          onChange={(e) => onFilterChange('company', e.target.value)}
          placeholder="Filter by company name"
          className="input-field"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          City
        </label>
        <input
          type="text"
          value={filters.city || ''}
          onChange={(e) => onFilterChange('city', e.target.value)}
          placeholder="Filter by city"
          className="input-field"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Website
        </label>
        <input
          type="text"
          value={filters.website || ''}
          onChange={(e) => onFilterChange('website', e.target.value)}
          placeholder="Filter by website"
          className="input-field"
        />
      </div>
    </div>
  );
}

function PostFiltersPanel({ filters, onFilterChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Author
        </label>
        <input
          type="text"
          value={filters.author || ''}
          onChange={(e) => onFilterChange('author', e.target.value)}
          placeholder="Filter by author name"
          className="input-field"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Min Comments
        </label>
        <select
          value={filters.minComments || ''}
          onChange={(e) => onFilterChange('minComments', e.target.value)}
          className="input-field"
        >
          <option value="">All posts</option>
          <option value="1">1+ comments</option>
          <option value="5">5+ comments</option>
          <option value="10">10+ comments</option>
        </select>
      </div>
    </div>
  );
}

const SearchFilters = ({
  type = 'users',
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    onClearFilters();
    setIsExpanded(false);
  };

  const hasActiveFilters = Object.values(filters).some(value =>
    value !== '' && value !== null && value !== undefined
  );

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span className="font-medium">Advanced Filters</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
          {hasActiveFilters && (
            <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {Object.values(filters).filter(v => v !== '' && v !== null && v !== undefined).length}
            </span>
          )}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-200 animate-fade-in">
          {type === 'users' ? (
            <UserFiltersPanel filters={filters} onFilterChange={handleFilterChange} />
          ) : (
            <PostFiltersPanel filters={filters} onFilterChange={handleFilterChange} />
          )}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="btn-secondary"
            >
              Close
            </button>
            <button
              type="button"
              onClick={clearAllFilters}
              className="btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
