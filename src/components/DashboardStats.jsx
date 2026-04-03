import React from 'react';
import { useAlbumsData } from '../hooks/useAlbumsData';

const DashboardStats = () => {
  const { stats, loading } = useAlbumsData();

  return (
    <>
      {/* Total Assets Indexed - Takes 3 columns */}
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
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">TOTAL PHOTOS</span>
          </div>
          <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+12%</span>
        </div>
        <div className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.totalPhotos.toLocaleString()}</div>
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
        <div className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.totalCollections}</div>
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
        <div className="text-2xl font-bold text-gray-900">{loading ? '...' : `${stats.storageUsed}%`}</div>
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

      {/* User Avatars - Takes 2 columns */}
      <div 
        style={{
          gridColumn: '11 / 13',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(169, 180, 185, 0.1)',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <span className="text-sm text-gray-500 font-medium">ACTIVE USERS</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{loading ? '...' : stats.activeCurators}</div>
        </div>
        
        <div className="flex -space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">JD</div>
          <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">AS</div>
          <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-semibold">MK</div>
          <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold">+1</div>
        </div>
      </div>
    </>
  );
};

export default DashboardStats;
