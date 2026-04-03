import React, { useState } from 'react';
import FilterSidebar from './FilterSidebar';
import CommentsTable from './CommentsTable';

const CommentsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="comments-page">
      {/* Page Header & Bento Controls */}
      <div 
        className="page-header"
        style={{
          width: '960px',
          height: '92px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: 'rotate(0deg)',
          opacity: 1,
          marginBottom: '24px'
        }}
      >
        {/* Left side - Title and Description */}
        <div 
          style={{
            flex: '0 0 auto',
            maxWidth: '600px'
          }}
        >
          <div className="flex items-baseline gap-2 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Comments</h1>
            <span className="text-lg text-blue-600 font-medium">/ 500 total</span>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-600">
              Manage and curate community feedback across all editorial posts.
            </p>
            <p className="text-sm text-gray-600">
              Utilize inline inspection for content moderation.
            </p>
          </div>
        </div>
        
        {/* Right side - Filter Buttons */}
        <div 
          style={{
            flex: '0 0 auto',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center'
          }}
        >
          <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1">
            <button
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'all'
                  ? 'bg-white text-blue-600 border border-blue-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setActiveFilter('all')}
            >
              All
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'unread'
                  ? 'bg-white text-blue-600 border border-blue-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setActiveFilter('unread')}
            >
              Unread
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'flagged'
                  ? 'bg-white text-blue-600 border border-blue-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setActiveFilter('flagged')}
            >
              Flagged
            </button>
          </div>
        </div>
      </div>
      
      {/* Dashboard Grid: Filters & Table */}
      <div 
        className="dashboard-grid"
        style={{
          width: '960px',
          height: '716.5px',
          display: 'grid',
          gridTemplateRows: '1fr',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '24px',
          transform: 'rotate(0deg)',
          opacity: 1
        }}
      >
        {/* Sidebar - Takes first 3 columns */}
        <div 
          style={{
            gridColumn: '1 / 4',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <FilterSidebar />
        </div>
        
        {/* Comments Table - Takes remaining 9 columns */}
        <div 
          style={{
            gridColumn: '4 / 13',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <CommentsTable filter={activeFilter} />
        </div>
      </div>
    </div>
  );
};

export default CommentsPage;
