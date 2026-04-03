import React from 'react';

const PhotosTable = ({ data, loading, error }) => {
  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Loading photos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-600">Error loading photos: {error.message}</div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="text-gray-500">No photos found</div>
      </div>
    );
  }

  return (
    <div className="photos-table">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 bg-gray-50">
        <div className="col-span-1 text-xs font-medium text-gray-500 uppercase tracking-wider">ID</div>
        <div className="col-span-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Preview</div>
        <div className="col-span-4 text-xs font-medium text-gray-500 uppercase tracking-wider">Title</div>
        <div className="col-span-3 text-xs font-medium text-gray-500 uppercase tracking-wider">URL</div>
        <div className="col-span-2 text-xs font-medium text-gray-500 uppercase tracking-wider">Album ID</div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200">
        {data.map((photo) => (
          <div key={photo.id} className="grid grid-cols-12 gap-4 p-4 hover:bg-gray-50 transition-colors">
            {/* ID */}
            <div className="col-span-1 text-sm text-gray-900 font-medium">
              #{photo.id}
            </div>

            {/* Preview */}
            <div className="col-span-2">
              <img 
                src={`https://picsum.photos/seed/${photo.id}/150/150.jpg`} 
                alt={photo.title}
                className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                onError={(e) => {
                  e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='Arial' font-size='12' fill='%236b7280'%3E${photo.id}%3C/text%3E%3C/svg%3E`;
                }}
              />
            </div>

            {/* Title */}
            <div className="col-span-4 text-sm text-gray-900 truncate">
              {photo.title}
            </div>

            {/* URL */}
            <div className="col-span-3 text-sm text-blue-600 hover:text-blue-800 truncate cursor-pointer">
              <a href={photo.url} target="_blank" rel="noopener noreferrer">
                {photo.url}
              </a>
            </div>

            {/* Album ID */}
            <div className="col-span-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                Album {photo.albumId || (photo.id % 10) + 1}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotosTable;
