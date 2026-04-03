import React, { useState } from 'react';

const AlbumsTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All Categories');

  const albums = [
    {
      id: 1,
      name: 'Summer Collection 2024',
      category: 'Photography',
      photos: 342,
      size: '2.4 GB',
      lastModified: '2 hours ago',
      image: 'album1'
    },
    {
      id: 2,
      name: 'Design Portfolio',
      category: 'Design',
      photos: 128,
      size: '856 MB',
      lastModified: '1 day ago',
      image: 'album2'
    },
    {
      id: 3,
      name: 'Nature Landscapes',
      category: 'Photography',
      photos: 567,
      size: '4.1 GB',
      lastModified: '3 days ago',
      image: 'album3'
    },
    {
      id: 4,
      name: 'Abstract Art',
      category: 'Art',
      photos: 89,
      size: '342 MB',
      lastModified: '1 week ago',
      image: 'album4'
    },
    {
      id: 5,
      name: 'Urban Architecture',
      category: 'Photography',
      photos: 234,
      size: '1.8 GB',
      lastModified: '2 weeks ago',
      image: 'album5'
    }
  ];

  const getCategoryClass = (category) => {
    switch(category.toLowerCase()) {
      case 'photography': return 'photography';
      case 'design': return 'design';
      case 'art': return 'art';
      default: return '';
    }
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
          </select>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="albums-table">
          <thead>
            <tr>
              <th>Album Name</th>
              <th>Category</th>
              <th>Photos</th>
              <th>Size</th>
              <th>Last Modified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {albums.map((album) => (
              <tr key={album.id}>
                <td>
                  <div className="album-info">
                    <img
                      src={`https://picsum.photos/seed/${album.image}/40/40.jpg`}
                      alt={album.name}
                    />
                    <span>{album.name}</span>
                  </div>
                </td>
                <td>
                  <span className={`category-tag ${getCategoryClass(album.category)}`}>
                    {album.category}
                  </span>
                </td>
                <td>{album.photos}</td>
                <td>{album.size}</td>
                <td>{album.lastModified}</td>
                <td>
                  <button className="action-btn">⋮</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="pagination">
        <button className="pagination-btn" disabled>Previous</button>
        <div className="page-numbers">
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <span className="page-ellipsis">...</span>
          <button className="page-btn">12</button>
        </div>
        <button className="pagination-btn">Next</button>
      </div>
    </section>
  );
};

export default AlbumsTable;
