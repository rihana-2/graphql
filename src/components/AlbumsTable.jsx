import React, { useState } from 'react';
import { useAlbumsData, usePagination } from '../hooks/useAlbumsData';

const AlbumsTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All Categories');
  const { albums, loading } = useAlbumsData();

  const categories = ['Photography', 'Design', 'Art', 'Nature', 'Architecture'];
  
  const processedAlbums = albums.map((album, index) => ({
    id: album.id,
    name: album.title,
    category: categories[index % categories.length],
    photos: Math.floor(Math.random() * 500) + 50,
    size: `${(Math.random() * 4 + 0.5).toFixed(1)} GB`,
    lastModified: `${Math.floor(Math.random() * 30) + 1} days ago`,
    owner: album.user?.name || 'Unknown User',
    image: `album${album.id}`
  }));

  const filteredAlbums = processedAlbums.filter(album => {
    const matchesSearch = album.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         album.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All Categories' || album.category === filter;
    return matchesSearch && matchesFilter;
  });

  const {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    nextPage,
    prevPage,
    hasNextPage,
    hasPrevPage
  } = usePagination(filteredAlbums, 4);

  const startIndex = (currentPage - 1) * 4;
  const endIndex = startIndex + 4;

  const getCategoryClass = (category) => {
    switch(category.toLowerCase()) {
      case 'photography': return 'photography';
      case 'design': return 'design';
      case 'art': return 'art';
      case 'nature': return 'nature';
      case 'architecture': return 'architecture';
      default: return '';
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (currentPage <= 3) {
        for (let i = 2; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <section className="table-container">
      <div className="table-header">
        <h2>Album Collections</h2>
        <div className="table-controls">
          <input
            type="search"
            placeholder="Search albums..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All Categories</option>
            <option>Photography</option>
            <option>Design</option>
            <option>Art</option>
            <option>Nature</option>
            <option>Architecture</option>
          </select>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="albums-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>PREVIEW</th>
              <th>ALBUM TITLE</th>
              <th>OWNER / USER</th>
              <th>QUANTITY</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" style={{textAlign: 'center', padding: '40px'}}>
                  Loading albums...
                </td>
              </tr>
            ) : currentItems.map((album) => (
              <tr key={album.id}>
                <td>#{album.id}</td>
                <td>
                  <div className="preview-images">
                    <img
                      src={`https://picsum.photos/seed/${album.image}a/80/48.jpg`}
                      alt={album.name}
                    />
                    <img
                      src={`https://picsum.photos/seed/${album.image}b/80/48.jpg`}
                      alt={album.name}
                    />
                  </div>
                </td>
                <td>
                  <div>
                    <div style={{fontWeight: '500', color: '#1f2937'}}>{album.name}</div>
                    <div style={{fontSize: '12px', color: '#64748b', marginTop: '4px'}}>Created {album.lastModified}</div>
                  </div>
                </td>
                <td>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <div style={{width: '32px', height: '32px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', color: '#64748b'}}>
                      {album.owner.charAt(0).toUpperCase()}
                    </div>
                    <span>{album.owner}</span>
                  </div>
                </td>
                <td>
                  <div style={{display: 'flex', alignItems: 'center', gap: '4px'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <path d="M9 9h6v6H9z"/>
                    </svg>
                    <span>{album.photos}</span>
                  </div>
                </td>
                <td>
                  <button className="action-btn">⋮</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="pagination">
        <div className="pagination-info">
          Showing {startIndex + 1} to {Math.min(endIndex, filteredAlbums.length)} of {filteredAlbums.length} albums
        </div>
        <div className="pagination-controls">
          <button 
            className="pagination-btn" 
            disabled={!hasPrevPage}
            onClick={prevPage}
          >
            ←
          </button>
          <div className="page-numbers">
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={index} className="page-ellipsis">...</span>
              ) : (
                <button 
                  key={index}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => goToPage(page)}
                >
                  {page}
                </button>
              )
            ))}
          </div>
          <button 
            className="pagination-btn" 
            disabled={!hasNextPage}
            onClick={nextPage}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default AlbumsTable;
