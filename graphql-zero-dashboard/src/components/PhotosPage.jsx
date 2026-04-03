import React, { useState, useEffect } from 'react';
import { useQuery, gql } from '@apollo/client';
import PhotosTable from './PhotosTable';
import DashboardStats from './DashboardStats';

const GET_PHOTOS = gql`
  query GetPhotos {
    photos {
      data {
        id
        title
        url
        thumbnailUrl
      }
    }
  }
`;

const PhotosPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAlbum, setSelectedAlbum] = useState('all');
  const [sortBy, setSortBy] = useState('id');
  const itemsPerPage = 4;

  const { data, loading, error } = useQuery(GET_PHOTOS, {
    errorPolicy: 'all'
  });

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAlbumFilter = (albumId) => {
    setSelectedAlbum(albumId);
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    setSortBy(field);
    setCurrentPage(1);
  };

  return (
    <div 
      className="photos-page"
      style={{
        width: '1040px',
        height: '1208px',
        transform: 'rotate(0deg)',
        opacity: 1,
        position: 'relative',
        backgroundColor: '#f8fafc'
      }}
    >
      {/* Breadcrumbs & Header */}
      <div 
        style={{
          position: 'absolute',
          width: '976px',
          height: '116.5px',
          top: '96px',
          left: '32px',
          justifyContent: 'space-between',
          transform: 'rotate(0deg)',
          opacity: 1,
          display: 'flex',
          alignItems: 'flex-start'
        }}
      >
        {/* Left side - Breadcrumbs and Title */}
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-500 font-medium">DASHBOARD</span>
            <span className="text-gray-400">/</span>
            <span className="text-sm text-blue-600 font-medium">PHOTOS</span>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Image Library</h1>
            <p className="text-sm text-gray-600 max-w-2xl">
              Manage your application's visual assets across all albums. Filter by ID or album to optimize data retrieval.
            </p>
          </div>
        </div>
        
        {/* Right side - Upload Button */}
        <div style={{ flex: '0 0 auto' }}>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload Photo
          </button>
        </div>
      </div>

      {/* Dashboard Stats Bento (Asymmetric) */}
      <div 
        style={{
          position: 'absolute',
          width: '976px',
          height: '166px',
          top: '244.5px',
          left: '32px',
          rows: '1',
          columns: '12',
          rowGap: '24px',
          columnGap: '24px',
          angle: '0deg',
          opacity: 1,
          display: 'grid',
          gridTemplateRows: '1fr',
          gridTemplateColumns: 'repeat(12, 1fr)'
        }}
      >
        {/* Total Photos - Takes 3 columns */}
        <div 
          style={{
            gridColumn: '1 / 4',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(169, 180, 185, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500 font-medium">TOTAL PHOTOS</span>
            <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+12%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">5,248</div>
          
          {/* User avatars at the bottom */}
          <div 
            style={{
              width: '124px',
              height: '40px',
              angle: '0deg',
              opacity: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 'auto'
            }}
          >
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">JD</div>
              <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">AS</div>
              <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">MK</div>
              <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold">+1</div>
            </div>
          </div>
        </div>

        {/* Active Albums - Takes 2 columns */}
        <div 
          style={{
            gridColumn: '4 / 6',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(169, 180, 185, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11a2 2 0 00-2 2v6a2 2 0 002 2m0-6a2 2 0 012-2v6a2 2 0 01-2 2m0-6a2 2 0 012-2v6a2 2 0 00-2-2" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">ACTIVE ALBUMS</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">12</div>
        </div>

        {/* Storage Used - Takes 3 columns */}
        <div 
          style={{
            gridColumn: '6 / 9',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(169, 180, 185, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0-2.21 3.582-4 8-4s-8 1.79-8 4m0 5c0 2.21-3.582 4-8 4s8-1.79 8-4m0 5c0 2.21-3.582 4-8 4s8-1.79 8-4m0 5c0 2.21-3.582 4-8 4s8-1.79 8-4" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">STORAGE USED</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">67%</div>
        </div>

        {/* CDN Hits - Takes 2 columns */}
        <div 
          style={{
            gridColumn: '9 / 11',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(169, 180, 185, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11m-11 0l9 11-4-4" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">CDN HITS</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">99.9%</div>
        </div>

        {/* Active Users - Takes 2 columns */}
        <div 
          style={{
            gridColumn: '11 / 13',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(169, 180, 185, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div className="flex -space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">JD</div>
            <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">AS</div>
            <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">MK</div>
            <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold">+1</div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div 
        style={{
          position: 'absolute',
          width: '976px',
          height: '34px',
          top: '442.5px',
          left: '32px',
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          transform: 'rotate(0deg)',
          opacity: 1
        }}
      >
        <select 
          className="px-3 py-1 border border-gray-300 rounded-md text-sm bg-white"
          value={selectedAlbum}
          onChange={(e) => handleAlbumFilter(e.target.value)}
        >
          <option value="all">All Albums</option>
          <option value="1">Album 1</option>
          <option value="2">Album 2</option>
          <option value="3">Album 3</option>
        </select>
        
        <select 
          className="px-3 py-1 border border-gray-300 rounded-md text-sm bg-white"
          value={sortBy}
          onChange={(e) => handleSort(e.target.value)}
        >
          <option value="id">Sort by ID</option>
          <option value="title">Sort by Title</option>
          <option value="albumId">Sort by Album</option>
        </select>
        
        <button className="px-3 py-1 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-50 transition-colors">
          Advanced Filters
        </button>
      </div>

      {/* High-Density Editorial Table */}
      <div 
        style={{
          position: 'absolute',
          width: '976px',
          top: '496.5px',
          left: '32px',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(169, 180, 185, 0.1)',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0px 1px 2px 0px #0000000D'
        }}
      >
        <div className="h-full flex flex-col">
          <PhotosTable 
            data={data?.photos?.data?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage) || []}
            loading={loading}
            error={error}
          />
          
          {/* Pagination - Inside Table */}
          {data && data.photos && data.photos.data && (
            <div 
              style={{
                width: '100%',
                height: '81px',
                backgroundColor: '#F0F4F74D',
                borderTop: '1px solid #A9B4B91A',
                paddingTop: '24px',
                paddingRight: '32px',
                paddingBottom: '24px',
                paddingLeft: '32px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 'auto'
              }}
            >
              <div className="text-sm text-gray-600">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, data.photos.data.length)} of {data.photos.data.length} photos
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm rounded-md bg-white border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                
                {/* Show only pages 1-4 */}
                {[1, 2, 3, 4].map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1 text-sm rounded-md ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= Math.ceil(data.photos.data.length / itemsPerPage)}
                  className="px-3 py-1 text-sm rounded-md bg-white border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Contextual Assistant (Floating UI Detail) */}
      <div 
        style={{
          position: 'absolute',
          width: '976px',
          height: '144.5px',
          top: '1015.5px',
          left: '32px',
          borderRadius: '16px',
          borderWidth: '1px',
          gap: '32px',
          padding: '32px',
          background: '#FFFFFFCC',
          border: '1px solid #A9B4B91A',
          backdropFilter: 'blur(12px)',
          transform: 'rotate(0deg)',
          opacity: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div className="flex items-start gap-4 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Quick Tips</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Navigate through photos using the pagination controls below the table. Each page displays 4 photos for optimal viewing experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotosPage;
