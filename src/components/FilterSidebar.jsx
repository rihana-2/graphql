import React, { useState } from 'react';

const FilterSidebar = () => {
  const [selectedPost, setSelectedPost] = useState('all');
  const [dateRange, setDateRange] = useState('7days');

  return (
    <div 
      className="filter-sidebar"
      style={{
        width: '222px',
        height: '716px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        transform: 'rotate(0deg)',
        opacity: 1,
        paddingBottom: '5.5px'
      }}
    >
      {/* Post Association */}
      <div className="filter-section">
        <label className="block text-sm font-medium text-gray-700 mb-2">Post Association</label>
        <select 
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedPost}
          onChange={(e) => setSelectedPost(e.target.value)}
        >
          <option value="all">All Post IDs</option>
          <option value="1">Post 1</option>
          <option value="2">Post 2</option>
          <option value="3">Post 3</option>
        </select>
      </div>

      {/* Date Range */}
      <div className="filter-section">
        <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
        <div className="space-y-2">
          <button 
            className={`w-full px-3 py-2 text-left rounded-lg border transition-colors ${
              dateRange === '24hours' 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => setDateRange('24hours')}
          >
            Last 24 Hours
          </button>
          <button 
            className={`w-full px-3 py-2 text-left rounded-lg border transition-colors ${
              dateRange === '7days' 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => setDateRange('7days')}
          >
            Last 7 Days
          </button>
          <button 
            className="w-full px-3 py-2 text-left rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Custom Range
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="filter-section">
        <label className="block text-sm font-medium text-gray-700 mb-2">Quick Stats</label>
        <div className="space-y-3">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">AVG/DAY</div>
            <div className="text-2xl font-bold text-gray-900">42</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">SENTIMENT</div>
            <div className="text-2xl font-bold text-green-600">+8.2%</div>
          </div>
        </div>
      </div>

      {/* Custom Query Card */}
      <div className="filter-section flex-1">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 h-full flex flex-col justify-between">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Custom Query</h4>
            <p className="text-sm text-gray-600 mb-3">
              Build complex queries with our visual explorer tool
            </p>
          </div>
          <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            Open Explorer
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
